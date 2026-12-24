import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

interface Wave08WordSvgProps {
  svgKey: string;
  size?: number;
}

const PositionBoxTile: React.FC<{
  size: number;
  bg: string;
  mode:
    | 'inside'
    | 'outside'
    | 'above'
    | 'below'
    | 'beside'
    | 'between'
    | 'behind'
    | 'in_front';
}> = ({ size, bg, mode }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    {mode === 'between' ? (
      <>
        <Rect x="10" y="20" width="14" height="24" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <Rect x="40" y="20" width="14" height="24" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <Circle cx="32" cy="32" r="5.5" fill="#0F766E" />
      </>
    ) : mode === 'behind' ? (
      <>
        <Circle cx="41" cy="24" r="9" fill="#0F766E" />
        <Rect x="16" y="22" width="26" height="26" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
      </>
    ) : mode === 'in_front' ? (
      <>
        <Rect x="18" y="18" width="28" height="28" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <Circle cx="32" cy="40" r="9" fill="#0F766E" />
      </>
    ) : mode === 'inside' ? (
      <>
        <Rect x="16" y="16" width="32" height="32" rx="5" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
        <Circle cx="32" cy="32" r="7" fill="#0F766E" />
      </>
    ) : mode === 'outside' ? (
      <>
        <Rect x="14" y="20" width="26" height="26" rx="5" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
        <Circle cx="49" cy="17" r="6" fill="#0F766E" />
      </>
    ) : mode === 'above' ? (
      <>
        <Rect x="18" y="30" width="28" height="22" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <Circle cx="32" cy="17" r="7" fill="#0F766E" />
      </>
    ) : mode === 'below' ? (
      <>
        <Rect x="18" y="12" width="28" height="22" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <Circle cx="32" cy="47" r="7" fill="#0F766E" />
      </>
    ) : (
      <>
        <Rect x="12" y="22" width="24" height="24" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        <Circle cx="46" cy="34" r="7" fill="#0F766E" />
      </>
    )}
  </Svg>
);

const ArrowDirTile: React.FC<{
  size: number;
  bg: string;
  color: string;
  label: string;
  angle: number;
}> = ({ size, bg, color, label, angle }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Rect width="64" height="64" rx="16" fill={bg} />
    <Circle cx="32" cy="32" r="21" fill="#FFFFFF" stroke={color} strokeWidth="2" />
    <Path
      d="M32 16 V46 M23 25 L32 16 L41 25"
      fill="none"
      stroke={color}
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      transform={`rotate(${angle} 32 32)`}
    />
    <SvgText x="32" y="57" textAnchor="middle" fill={color} fontSize="8" fontWeight="800">
      {label}
    </SvgText>
  </Svg>
);

export const Wave08WordSvg: React.FC<Wave08WordSvgProps> = ({
  svgKey,
  size = 56,
}) => {
  switch (svgKey) {
    // =========================================================================
    // CATEGORY 22: TRAVEL & AIRPORT (50 bespoke vector graphics)
    // =========================================================================
    case 'c22:travel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="26" cy="34" r="14" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <Ellipse cx="26" cy="34" rx="6" ry="14" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
          <Path d="M40 16 L54 14 L46 26 L38 22 Z" fill="#0369A1" />
        </Svg>
      );
    case 'c22:trip':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M16 42 Q32 14 48 42" fill="none" stroke="#0284C7" strokeWidth="3" strokeDasharray="4 3" />
          <Circle cx="16" cy="42" r="5" fill="#16A34A" />
          <Circle cx="48" cy="42" r="5" fill="#E11D48" />
        </Svg>
      );
    case 'c22:journey':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M14 50 C14 34 48 36 48 16" fill="none" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
          <Circle cx="14" cy="50" r="4" fill="#FACC15" />
          <Circle cx="48" cy="16" r="4" fill="#DC2626" />
        </Svg>
      );
    case 'c22:vacation':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Circle cx="19" cy="19" r="7" fill="#FACC15" />
          <Rect x="10" y="42" width="44" height="10" rx="4" fill="#FDE68A" />
          <Line x1="40" y1="24" x2="36" y2="44" stroke="#78350F" strokeWidth="3.5" />
          <Path d="M40 24 L26 20 M40 24 L52 19 M40 24 L28 31 M40 24 L52 31" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c22:tourist':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Ellipse cx="32" cy="18" rx="15" ry="4" fill="#F59E0B" />
          <Circle cx="32" cy="24" r="7" fill="#FDE6D2" />
          <Path d="M20 50 C20 35 44 35 44 50 Z" fill="#0284C7" />
          <Rect x="25" y="38" width="14" height="9" rx="2" fill="#1E293B" />
          <Circle cx="32" cy="42.5" r="2.5" fill="#38BDF8" />
        </Svg>
      );
    case 'c22:airport':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M24 14 H40 L37 26 H27 Z" fill="#0369A1" />
          <Rect x="29" y="26" width="6" height="24" fill="#475569" />
          <Rect x="10" y="38" width="44" height="12" rx="2" fill="#94A3B8" />
        </Svg>
      );
    case 'c22:terminal':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M10 26 Q32 14 54 26 V50 H10 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Rect x="16" y="30" width="12" height="14" fill="#38BDF8" />
          <Rect x="36" y="30" width="12" height="14" fill="#38BDF8" />
        </Svg>
      );
    case 'c22:flight':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="22" cy="42" r="7" fill="#FFFFFF" />
          <Circle cx="30" cy="42" r="6" fill="#FFFFFF" />
          <Path d="M16 26 L48 16 L36 30 L42 36 L34 36 L28 30 L18 32 Z" fill="#0369A1" />
        </Svg>
      );
    case 'c22:airplane':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Ellipse cx="32" cy="32" rx="20" ry="5" fill="#0369A1" />
          <Path d="M26 30 L34 14 H40 L34 30 Z" fill="#0284C7" />
          <Path d="M26 34 L34 50 H40 L34 34 Z" fill="#0284C7" />
          <Path d="M13 30 L18 20 H22 L19 30 Z" fill="#0369A1" />
        </Svg>
      );
    case 'c22:runway':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M12 52 L24 12 H40 L52 52 Z" fill="#334155" />
          <Line x1="32" y1="16" x2="32" y2="23" stroke="#FFFFFF" strokeWidth="3" />
          <Line x1="32" y1="29" x2="32" y2="37" stroke="#FFFFFF" strokeWidth="3" />
          <Line x1="32" y1="43" x2="32" y2="50" stroke="#FFFFFF" strokeWidth="3" />
        </Svg>
      );
    case 'c22:takeoff':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="12" y1="50" x2="52" y2="50" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M16 36 L46 20 L38 30 L42 35 L33 34 L25 32 Z" fill="#0369A1" />
        </Svg>
      );
    case 'c22:landing':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Line x1="12" y1="50" x2="52" y2="50" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M16 20 L48 36 L34 38 L30 43 L25 35 L18 28 Z" fill="#C2410C" />
        </Svg>
      );
    case 'c22:passport':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="17" y="12" width="30" height="40" rx="4" fill="#1E3A8A" />
          <Circle cx="32" cy="29" r="8" fill="none" stroke="#FACC15" strokeWidth="2" />
          <Line x1="24" y1="29" x2="40" y2="29" stroke="#FACC15" strokeWidth="1.5" />
          <Line x1="24" y1="43" x2="40" y2="43" stroke="#FACC15" strokeWidth="2.2" />
        </Svg>
      );
    case 'c22:visa':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Rect x="14" y="16" width="36" height="32" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
          <Circle cx="32" cy="32" r="11" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="3 2" />
          <SvgText x="32" y="35.5" textAnchor="middle" fill="#DC2626" fontSize="9.5" fontWeight="800">
            VISA
          </SvgText>
        </Svg>
      );
    case 'c22:ticket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="20" width="44" height="24" rx="4" fill="#F59E0B" />
          <Line x1="38" y1="20" x2="38" y2="44" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="3 3" />
          <Line x1="16" y1="29" x2="32" y2="29" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <Line x1="16" y1="36" x2="28" y2="36" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      );
    case 'c22:boarding_pass':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="18" width="44" height="28" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
          <Rect x="10" y="18" width="44" height="8" fill="#0369A1" />
          <Rect x="16" y="31" width="12" height="10" fill="#1E293B" />
          <SvgText x="41" y="40" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="800">
            12A
          </SvgText>
        </Svg>
      );
    case 'c22:itinerary':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="16" y="12" width="32" height="40" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Circle cx="24" cy="23" r="2.5" fill="#0F766E" />
          <Line x1="30" y1="23" x2="42" y2="23" stroke="#334155" strokeWidth="2" />
          <Circle cx="24" cy="32" r="2.5" fill="#0F766E" />
          <Line x1="30" y1="32" x2="42" y2="32" stroke="#334155" strokeWidth="2" />
          <Circle cx="24" cy="41" r="2.5" fill="#0F766E" />
          <Line x1="30" y1="41" x2="42" y2="41" stroke="#334155" strokeWidth="2" />
        </Svg>
      );
    case 'c22:check_in':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Rect x="12" y="34" width="40" height="16" rx="3" fill="#0F766E" />
          <Circle cx="28" cy="20" r="6.5" fill="#FDE6D2" />
          <Path d="M18 34 C18 26 38 26 38 34 Z" fill="#0284C7" />
          <Rect x="40" y="24" width="10" height="10" rx="1.5" fill="#FACC15" />
        </Svg>
      );
    case 'c22:departure':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="12" y="16" width="40" height="32" rx="6" fill="#0369A1" />
          <Path d="M22 36 L44 24 L38 33 L42 36 L34 36 Z" fill="#FACC15" />
          <Line x1="18" y1="42" x2="46" y2="42" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c22:arrival':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="12" y="16" width="40" height="32" rx="6" fill="#047857" />
          <Path d="M20 24 L42 36 L32 37 L28 40 L24 33 Z" fill="#FFFFFF" />
          <Line x1="18" y1="42" x2="46" y2="42" stroke="#A7F3D0" strokeWidth="2" />
        </Svg>
      );
    case 'c22:boarding_gate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="14" width="36" height="36" rx="4" fill="#1E3A8A" />
          <SvgText x="32" y="29" textAnchor="middle" fill="#FACC15" fontSize="11" fontWeight="800">
            G12
          </SvgText>
          <Rect x="24" y="34" width="16" height="16" fill="#38BDF8" />
        </Svg>
      );
    case 'c22:delay':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="32" cy="32" r="18" fill="#FFFFFF" stroke="#D97706" strokeWidth="3" />
          <Line x1="32" y1="32" x2="32" y2="21" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <Line x1="32" y1="32" x2="41" y2="37" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c22:on_time':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="32" r="18" fill="#16A34A" />
          <Path d="M23 32 L29 38 L42 25" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c22:security':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M16 50 V18 H48 V50" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinejoin="round" />
          <Circle cx="32" cy="28" r="5" fill="#0369A1" />
          <Rect x="27" y="34" width="10" height="14" rx="2" fill="#0369A1" />
        </Svg>
      );
    case 'c22:customs':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="16" y="24" width="32" height="22" rx="3" fill="#0369A1" />
          <Path d="M16 24 L20 14 H44 L48 24" fill="#93C5FD" />
          <Path d="M27 35 L31 39 L39 30" fill="none" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c22:passenger':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="24" cy="17" r="6.5" fill="#FDE6D2" />
          <Rect x="19" y="25" width="10" height="23" rx="3" fill="#0284C7" />
          <Line x1="36" y1="24" x2="36" y2="33" stroke="#475569" strokeWidth="2.5" />
          <Rect x="32" y="33" width="14" height="15" rx="3" fill="#EA580C" />
        </Svg>
      );
    case 'c22:window_seat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="28" y="14" width="18" height="26" rx="9" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
          <Path d="M16 24 V44 H32" fill="none" stroke="#1E3A8A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c22:aisle_seat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M22 22 V42 H38" fill="none" stroke="#0369A1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="46" y1="16" x2="46" y2="48" stroke="#16A34A" strokeWidth="3" strokeDasharray="4 4" />
        </Svg>
      );
    case 'c22:seatbelt':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF2F2" />
          <Line x1="10" y1="32" x2="25" y2="32" stroke="#1E293B" strokeWidth="8" />
          <Line x1="39" y1="32" x2="54" y2="32" stroke="#1E293B" strokeWidth="8" />
          <Rect x="24" y="24" width="16" height="16" rx="3" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <Rect x="29" y="28" width="6" height="8" rx="1" fill="#DC2626" />
        </Svg>
      );
    case 'c22:suitcase':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M26 20 V12 H38 V20" fill="none" stroke="#475569" strokeWidth="3" />
          <Rect x="16" y="20" width="32" height="28" rx="5" fill="#EA580C" />
          <Line x1="25" y1="20" x2="25" y2="48" stroke="#FED7AA" strokeWidth="2.5" />
          <Line x1="39" y1="20" x2="39" y2="48" stroke="#FED7AA" strokeWidth="2.5" />
          <Circle cx="22" cy="50" r="3" fill="#1E293B" />
          <Circle cx="42" cy="50" r="3" fill="#1E293B" />
        </Svg>
      );
    case 'c22:luggage':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="12" y="22" width="22" height="28" rx="4" fill="#2563EB" />
          <Rect x="32" y="30" width="20" height="20" rx="4" fill="#0F766E" />
          <Rect x="38" y="25" width="8" height="5" rx="1" fill="#1E293B" />
        </Svg>
      );
    case 'c22:carry_on':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M27 18 V12 H37 V18" fill="none" stroke="#334155" strokeWidth="2.5" />
          <Rect x="21" y="18" width="22" height="30" rx="4" fill="#0369A1" />
          <Rect x="25" y="26" width="14" height="10" rx="2" fill="#BAE6FD" />
        </Svg>
      );
    case 'c22:baggage_claim':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="22" y="18" width="20" height="18" rx="3" fill="#D97706" />
          <Rect x="10" y="36" width="44" height="10" rx="5" fill="#334155" />
          <Circle cx="18" cy="41" r="2" fill="#94A3B8" />
          <Circle cx="32" cy="41" r="2" fill="#94A3B8" />
          <Circle cx="46" cy="41" r="2" fill="#94A3B8" />
        </Svg>
      );
    case 'c22:luggage_tag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M32 10 C32 16 32 18 32 22" fill="none" stroke="#78350F" strokeWidth="3" />
          <Rect x="20" y="22" width="24" height="30" rx="4" fill="#F59E0B" />
          <Rect x="24" y="30" width="16" height="14" rx="2" fill="#FFFFFF" />
        </Svg>
      );
    case 'c22:hotel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="14" y="14" width="36" height="38" rx="4" fill="#0369A1" />
          <SvgText x="32" y="32" textAnchor="middle" fill="#FACC15" fontSize="16" fontWeight="800">
            H
          </SvgText>
          <Rect x="26" y="40" width="12" height="12" fill="#FFFFFF" />
        </Svg>
      );
    case 'c22:motel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="10" y="28" width="44" height="20" rx="2" fill="#EA580C" />
          <Rect x="16" y="36" width="8" height="12" fill="#FFFFFF" />
          <Rect x="28" y="36" width="8" height="12" fill="#FFFFFF" />
          <Rect x="40" y="36" width="8" height="12" fill="#FFFFFF" />
          <Rect x="22" y="15" width="20" height="9" rx="2" fill="#1E293B" />
        </Svg>
      );
    case 'c22:hostel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Line x1="16" y1="14" x2="16" y2="50" stroke="#0F766E" strokeWidth="3.5" />
          <Line x1="48" y1="14" x2="48" y2="50" stroke="#0F766E" strokeWidth="3.5" />
          <Rect x="16" y="22" width="32" height="7" fill="#14B8A6" />
          <Rect x="16" y="39" width="32" height="7" fill="#14B8A6" />
        </Svg>
      );
    case 'c22:resort':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="24" width="28" height="24" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <Circle cx="46" cy="24" r="9" fill="#16A34A" />
          <Rect x="44" y="32" width="4" height="16" fill="#78350F" />
        </Svg>
      );
    case 'c22:lobby':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M10 38 H54 V46 H10 Z" fill="#D97706" />
          <Rect x="16" y="26" width="32" height="12" rx="4" fill="#92400E" />
          <Circle cx="32" cy="18" r="5" fill="#FACC15" />
        </Svg>
      );
    case 'c22:reception':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M16 40 A16 14 0 0 1 48 40 Z" fill="#F59E0B" />
          <Circle cx="32" cy="24" r="3" fill="#78350F" />
          <Rect x="12" y="40" width="40" height="6" rx="2" fill="#78350F" />
        </Svg>
      );
    case 'c22:reservation':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="14" y="16" width="36" height="34" rx="5" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
          <Rect x="14" y="16" width="36" height="9" fill="#0F766E" />
          <Path d="M25 36 L30 41 L40 31" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c22:room_key':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="12" y="20" width="40" height="24" rx="4" fill="#1D4ED8" />
          <SvgText x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            KEY 402
          </SvgText>
        </Svg>
      );
    case 'c22:tour':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Line x1="20" y1="14" x2="20" y2="52" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <Path d="M20 14 L48 22 L20 30 Z" fill="#DC2626" />
        </Svg>
      );
    case 'c22:guidebook':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="16" y="12" width="32" height="40" rx="4" fill="#047857" />
          <Circle cx="32" cy="28" r="7" fill="#FACC15" />
          <Line x1="23" y1="42" x2="41" y2="42" stroke="#FFFFFF" strokeWidth="2.5" />
        </Svg>
      );
    case 'c22:postcard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="10" y="18" width="44" height="28" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
          <Circle cx="22" cy="29" r="5" fill="#FACC15" />
          <Path d="M12 43 L22 33 L32 43 Z" fill="#16A34A" />
          <Rect x="41" y="22" width="8" height="10" fill="#DC2626" />
        </Svg>
      );
    case 'c22:souvenir':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="32" cy="28" r="15" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.2" />
          <Path d="M24 38 L32 22 L40 38 Z" fill="#0369A1" />
          <Rect x="20" y="42" width="24" height="8" rx="3" fill="#78350F" />
        </Svg>
      );
    case 'c22:jet_lag':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="32" cy="34" r="16" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.5" />
          <Line x1="32" y1="34" x2="32" y2="23" stroke="#6D28D9" strokeWidth="2.5" />
          <Line x1="32" y1="34" x2="40" y2="34" stroke="#6D28D9" strokeWidth="2.5" />
          <SvgText x="46" y="18" fill="#6D28D9" fontSize="10" fontWeight="800">
            Zzz
          </SvgText>
        </Svg>
      );
    case 'c22:exchange_booth':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="12" y="16" width="40" height="34" rx="4" fill="#047857" />
          <Rect x="17" y="21" width="30" height="16" rx="2" fill="#FFFFFF" />
          <SvgText x="32" y="33" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="800">
            $ - EUR
          </SvgText>
        </Svg>
      );
    case 'c22:cruise':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="22" y="18" width="20" height="12" rx="2" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" />
          <Rect x="34" y="12" width="6" height="6" fill="#DC2626" />
          <Path d="M10 30 H54 L46 46 H18 Z" fill="#0369A1" />
          <Path d="M10 49 Q22 45 32 49 Q42 53 54 49" fill="none" stroke="#0284C7" strokeWidth="2.5" />
        </Svg>
      );
    case 'c22:tent':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M10 48 L32 14 L54 48 Z" fill="#EA580C" />
          <Path d="M25 48 L32 30 L39 48 Z" fill="#1E293B" />
        </Svg>
      );

    // =========================================================================
    // CATEGORY 23: VEHICLES & ROADS (50 bespoke vector graphics)
    // =========================================================================
    case 'c23:car':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M16 30 L22 20 H42 L48 30 H54 V42 H10 V30 Z" fill="#DC2626" />
          <Circle cx="20" cy="44" r="5" fill="#1E293B" />
          <Circle cx="44" cy="44" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:sedan':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M10 31 H18 L24 21 H40 L46 31 H54 V42 H10 Z" fill="#0369A1" />
          <Rect x="24" y="24" width="16" height="6" rx="1" fill="#BAE6FD" />
          <Circle cx="20" cy="44" r="5" fill="#1E293B" />
          <Circle cx="44" cy="44" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:suv':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M12 20 H42 L52 31 V43 H12 Z" fill="#0F766E" />
          <Rect x="16" y="23" width="11" height="8" fill="#BAE6FD" />
          <Rect x="30" y="23" width="11" height="8" fill="#BAE6FD" />
          <Circle cx="20" cy="45" r="5.5" fill="#1E293B" />
          <Circle cx="44" cy="45" r="5.5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:taxi':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="27" y="16" width="10" height="4" rx="1" fill="#1E293B" />
          <Path d="M10 31 H18 L24 20 H40 L46 31 H54 V42 H10 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
          <Circle cx="20" cy="44" r="5" fill="#1E293B" />
          <Circle cx="44" cy="44" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:police_car':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="28" y="15" width="8" height="4" rx="1" fill="#DC2626" />
          <Path d="M10 31 H18 L24 20 H40 L46 31 H54 V42 H10 Z" fill="#1E3A8A" />
          <Rect x="24" y="31" width="16" height="11" fill="#FFFFFF" />
          <Circle cx="20" cy="44" r="5" fill="#0F172A" />
          <Circle cx="44" cy="44" r="5" fill="#0F172A" />
        </Svg>
      );
    case 'c23:fire_truck':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Line x1="12" y1="18" x2="42" y2="18" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <Path d="M10 22 H44 L54 32 V43 H10 Z" fill="#DC2626" />
          <Rect x="42" y="25" width="8" height="7" fill="#BAE6FD" />
          <Circle cx="19" cy="45" r="5" fill="#1E293B" />
          <Circle cx="45" cy="45" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:bus':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="10" y="18" width="44" height="25" rx="5" fill="#0284C7" />
          <Rect x="15" y="22" width="10" height="8" rx="1.5" fill="#BAE6FD" />
          <Rect x="28" y="22" width="10" height="8" rx="1.5" fill="#BAE6FD" />
          <Rect x="41" y="22" width="8" height="8" rx="1.5" fill="#BAE6FD" />
          <Circle cx="20" cy="45" r="5" fill="#1E293B" />
          <Circle cx="44" cy="45" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:school_bus':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Rect x="10" y="18" width="42" height="25" rx="4" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.6" />
          <Rect x="15" y="22" width="9" height="8" fill="#1E293B" />
          <Rect x="27" y="22" width="9" height="8" fill="#1E293B" />
          <Rect x="39" y="22" width="9" height="8" fill="#1E293B" />
          <Circle cx="20" cy="45" r="5" fill="#1E293B" />
          <Circle cx="44" cy="45" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:bus_stop':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="32" y1="24" x2="32" y2="52" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="32" cy="19" r="9" fill="#0369A1" />
          <SvgText x="32" y="22.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800">
            BUS
          </SvgText>
        </Svg>
      );
    case 'c23:van':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M10 20 H40 L52 32 V43 H10 Z" fill="#475569" />
          <Rect x="36" y="23" width="10" height="8" fill="#BAE6FD" />
          <Circle cx="19" cy="45" r="5" fill="#0F172A" />
          <Circle cx="45" cy="45" r="5" fill="#0F172A" />
        </Svg>
      );
    case 'c23:truck':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="10" y="18" width="28" height="24" rx="2" fill="#EA580C" />
          <Path d="M38 25 H48 L54 33 V42 H38 Z" fill="#334155" />
          <Circle cx="18" cy="44" r="5" fill="#0F172A" />
          <Circle cx="46" cy="44" r="5" fill="#0F172A" />
        </Svg>
      );
    case 'c23:pickup':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Path d="M10 30 H28 V21 H42 L48 31 H54 V42 H10 Z" fill="#1D4ED8" />
          <Circle cx="20" cy="44" r="5" fill="#1E293B" />
          <Circle cx="44" cy="44" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:tractor':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="18" y="16" width="16" height="16" rx="2" fill="#16A34A" />
          <Rect x="34" y="25" width="14" height="14" rx="2" fill="#15803D" />
          <Circle cx="22" cy="42" r="9" fill="#1E293B" />
          <Circle cx="22" cy="42" r="4" fill="#FACC15" />
          <Circle cx="45" cy="44" r="5" fill="#1E293B" />
        </Svg>
      );
    case 'c23:train':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="14" width="32" height="30" rx="6" fill="#0369A1" />
          <Rect x="21" y="19" width="22" height="10" rx="2" fill="#BAE6FD" />
          <Circle cx="23" cy="36" r="2.5" fill="#FACC15" />
          <Circle cx="41" cy="36" r="2.5" fill="#FACC15" />
          <Line x1="20" y1="45" x2="14" y2="53" stroke="#475569" strokeWidth="3" />
          <Line x1="44" y1="45" x2="50" y2="53" stroke="#475569" strokeWidth="3" />
        </Svg>
      );
    case 'c23:train_station':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M12 28 L32 14 L52 28 V50 H12 Z" fill="#92400E" />
          <Circle cx="32" cy="24" r="4" fill="#FFFFFF" />
          <Rect x="24" y="34" width="16" height="16" rx="2" fill="#38BDF8" />
        </Svg>
      );
    case 'c23:subway':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Path d="M14 48 V28 A18 18 0 0 1 50 28 V48 Z" fill="#334155" />
          <Rect x="22" y="24" width="20" height="20" rx="5" fill="#38BDF8" />
          <Rect x="26" y="28" width="12" height="7" fill="#0F172A" />
        </Svg>
      );
    case 'c23:tram':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Line x1="10" y1="12" x2="54" y2="12" stroke="#475569" strokeWidth="2" />
          <Line x1="32" y1="12" x2="32" y2="20" stroke="#475569" strokeWidth="2.5" />
          <Rect x="16" y="20" width="32" height="26" rx="5" fill="#16A34A" />
          <Rect x="21" y="24" width="10" height="9" fill="#FFFFFF" />
          <Rect x="33" y="24" width="10" height="9" fill="#FFFFFF" />
        </Svg>
      );
    case 'c23:monorail':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="22" width="40" height="14" rx="7" fill="#0284C7" />
          <Rect x="10" y="36" width="44" height="6" fill="#334155" />
          <Rect x="29" y="42" width="6" height="10" fill="#475569" />
        </Svg>
      );
    case 'c23:bike':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="18" cy="40" r="10" fill="none" stroke="#1E293B" strokeWidth="3.2" />
          <Circle cx="46" cy="40" r="10" fill="none" stroke="#1E293B" strokeWidth="3.2" />
          <Path d="M18 40 L29 24 H40 L46 40 L31 40 Z" fill="none" stroke="#0F766E" strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      );
    case 'c23:bicycle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Circle cx="18" cy="41" r="10" fill="none" stroke="#2563EB" strokeWidth="3.2" />
          <Circle cx="46" cy="41" r="10" fill="none" stroke="#2563EB" strokeWidth="3.2" />
          <Path d="M18 41 L28 24 H39 L46 41 M28 24 L32 41" fill="none" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <Line x1="25" y1="22" x2="31" y2="22" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c23:tricycle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Circle cx="44" cy="39" r="10" fill="none" stroke="#DC2626" strokeWidth="3" />
          <Circle cx="17" cy="43" r="6" fill="none" stroke="#DC2626" strokeWidth="3" />
          <Path d="M17 43 L28 28 L44 39" fill="none" stroke="#0369A1" strokeWidth="3" />
          <Line x1="25" y1="26" x2="31" y2="26" stroke="#1E293B" strokeWidth="3" />
        </Svg>
      );
    case 'c23:motorcycle':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Circle cx="17" cy="41" r="9" fill="none" stroke="#1E293B" strokeWidth="4" />
          <Circle cx="47" cy="41" r="9" fill="none" stroke="#1E293B" strokeWidth="4" />
          <Path d="M17 34 L28 26 H40 L47 41" fill="none" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c23:scooter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Circle cx="18" cy="46" r="5" fill="#1E293B" />
          <Circle cx="46" cy="46" r="5" fill="#1E293B" />
          <Line x1="18" y1="45" x2="46" y2="45" stroke="#6D28D9" strokeWidth="4" />
          <Line x1="46" y1="45" x2="42" y2="16" stroke="#6D28D9" strokeWidth="3.5" />
          <Line x1="36" y1="16" x2="46" y2="16" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c23:skateboard':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FCF0E9" />
          <Path d="M10 34 Q14 38 18 38 H46 Q50 38 54 34" fill="none" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
          <Circle cx="20" cy="44" r="4" fill="#0369A1" />
          <Circle cx="44" cy="44" r="4" fill="#0369A1" />
        </Svg>
      );
    case 'c23:boat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 34 H52 L44 46 H20 Z" fill="#92400E" />
          <Path d="M10 49 Q22 45 32 49 Q42 53 54 49" fill="none" stroke="#0284C7" strokeWidth="2.5" />
        </Svg>
      );
    case 'c23:sailboat':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Line x1="32" y1="12" x2="32" y2="38" stroke="#475569" strokeWidth="2.5" />
          <Path d="M32 13 L48 36 H32 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="1.8" />
          <Path d="M14 38 H50 L44 48 H20 Z" fill="#0369A1" />
        </Svg>
      );
    case 'c23:ship':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Rect x="16" y="22" width="12" height="10" fill="#DC2626" />
          <Rect x="30" y="22" width="12" height="10" fill="#FACC15" />
          <Path d="M10 32 H54 L48 48 H16 Z" fill="#1E3A8A" />
        </Svg>
      );
    case 'c23:ferry':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="16" y="20" width="32" height="12" rx="2" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <Path d="M10 32 H54 L48 46 H16 Z" fill="#0F766E" />
          <Line x1="20" y1="26" x2="44" y2="26" stroke="#38BDF8" strokeWidth="3" />
        </Svg>
      );
    case 'c23:kayak':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEFCE8" />
          <Path d="M10 38 Q32 28 54 38 Q32 48 10 38 Z" fill="#EA580C" />
          <Line x1="18" y1="22" x2="46" y2="48" stroke="#1E293B" strokeWidth="3" />
        </Svg>
      );
    case 'c23:yacht':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M22 24 H42 L48 34 H16 Z" fill="#0369A1" />
          <Path d="M12 34 H54 L44 46 H14 Z" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.2" />
        </Svg>
      );
    case 'c23:helicopter':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Line x1="12" y1="16" x2="52" y2="16" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <Line x1="32" y1="16" x2="32" y2="24" stroke="#475569" strokeWidth="3" />
          <Ellipse cx="29" cy="33" rx="15" ry="9" fill="#0284C7" />
          <Line x1="42" y1="33" x2="54" y2="33" stroke="#0284C7" strokeWidth="4" />
          <Line x1="18" y1="47" x2="40" y2="47" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c23:rocket':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Path d="M32 10 C40 18 40 36 37 42 H27 C24 36 24 18 32 10 Z" fill="#FFFFFF" />
          <Path d="M25 36 L17 44 H25 Z" fill="#DC2626" />
          <Path d="M39 36 L47 44 H39 Z" fill="#DC2626" />
          <Circle cx="32" cy="24" r="4" fill="#38BDF8" />
          <Path d="M28 42 L32 54 L36 42 Z" fill="#F97316" />
        </Svg>
      );
    case 'c23:balloon':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="32" cy="26" r="15" fill="#EC4899" />
          <Ellipse cx="32" cy="26" rx="7" ry="15" fill="#FACC15" />
          <Line x1="27" y1="40" x2="29" y2="46" stroke="#78350F" strokeWidth="1.8" />
          <Line x1="37" y1="40" x2="35" y2="46" stroke="#78350F" strokeWidth="1.8" />
          <Rect x="27" y="46" width="10" height="7" rx="1.5" fill="#92400E" />
        </Svg>
      );
    case 'c23:wheel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="32" cy="32" r="18" fill="none" stroke="#1E293B" strokeWidth="5" />
          <Circle cx="32" cy="32" r="5" fill="#0369A1" />
          <Line x1="32" y1="16" x2="32" y2="48" stroke="#64748B" strokeWidth="2.5" />
          <Line x1="16" y1="32" x2="48" y2="32" stroke="#64748B" strokeWidth="2.5" />
        </Svg>
      );
    case 'c23:tire':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Circle cx="32" cy="32" r="18" fill="#1E293B" />
          <Circle cx="32" cy="32" r="9" fill="#CBD5E1" />
          <Circle cx="32" cy="32" r="3" fill="#475569" />
        </Svg>
      );
    case 'c23:steering_wheel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="32" cy="32" r="18" fill="none" stroke="#0F172A" strokeWidth="4.5" />
          <Circle cx="32" cy="32" r="5" fill="#475569" />
          <Line x1="16" y1="32" x2="48" y2="32" stroke="#0F172A" strokeWidth="3.5" />
          <Line x1="32" y1="36" x2="32" y2="49" stroke="#0F172A" strokeWidth="3.5" />
        </Svg>
      );
    case 'c23:engine':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="16" y="24" width="32" height="22" rx="4" fill="#475569" />
          <Rect x="22" y="16" width="20" height="8" rx="2" fill="#DC2626" />
          <Circle cx="32" cy="35" r="5" fill="#FACC15" />
        </Svg>
      );
    case 'c23:headlight':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#1E293B" />
          <Path d="M24 20 A12 12 0 0 0 24 44 Z" fill="#FFFFFF" />
          <Line x1="30" y1="24" x2="48" y2="20" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <Line x1="30" y1="32" x2="50" y2="32" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <Line x1="30" y1="40" x2="48" y2="44" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c23:windshield':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M12 20 H52 L48 44 H16 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="2.5" />
          <Line x1="22" y1="44" x2="32" y2="26" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <Line x1="40" y1="44" x2="48" y2="26" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c23:trunk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Rect x="12" y="30" width="38" height="16" rx="3" fill="#0369A1" />
          <Path d="M12 30 L20 14" fill="none" stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
          <Rect x="19" y="24" width="12" height="6" fill="#D97706" />
        </Svg>
      );
    case 'c23:license_plate':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="10" y="22" width="44" height="20" rx="4" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2.5" />
          <SvgText x="32" y="36" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="800">
            ABC-123
          </SvgText>
        </Svg>
      );
    case 'c23:road':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 54 Q26 32 34 12 H44 Q36 32 30 54 Z" fill="#475569" />
          <Path d="M23 50 Q31 32 39 14" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />
        </Svg>
      );
    case 'c23:highway':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Path d="M8 52 L22 14 H42 L56 52 Z" fill="#334155" />
          <Line x1="32" y1="16" x2="32" y2="50" stroke="#FACC15" strokeWidth="2.5" />
          <Line x1="22" y1="26" x2="18" y2="48" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />
          <Line x1="42" y1="26" x2="46" y2="48" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />
        </Svg>
      );
    case 'c23:lane':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#334155" />
          <Line x1="18" y1="12" x2="18" y2="52" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="5 4" />
          <Line x1="46" y1="12" x2="46" y2="52" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="5 4" />
          <Path d="M32 42 V20 M25 27 L32 20 L39 27" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c23:intersection':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="22" y="8" width="20" height="48" fill="#475569" />
          <Rect x="8" y="22" width="48" height="20" fill="#475569" />
          <Line x1="32" y1="10" x2="32" y2="54" stroke="#FACC15" strokeWidth="2" strokeDasharray="3 3" />
          <Line x1="10" y1="32" x2="54" y2="32" stroke="#FACC15" strokeWidth="2" strokeDasharray="3 3" />
        </Svg>
      );
    case 'c23:roundabout':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="32" r="20" fill="#475569" />
          <Circle cx="32" cy="32" r="8" fill="#16A34A" />
        </Svg>
      );
    case 'c23:traffic_light':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="22" y="10" width="20" height="44" rx="5" fill="#1E293B" />
          <Circle cx="32" cy="20" r="4.5" fill="#DC2626" />
          <Circle cx="32" cy="32" r="4.5" fill="#FACC15" />
          <Circle cx="32" cy="44" r="4.5" fill="#16A34A" />
        </Svg>
      );
    case 'c23:stop_sign':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M23 12 H41 L52 23 V41 L41 52 H23 L12 41 V23 Z" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
          <SvgText x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
            STOP
          </SvgText>
        </Svg>
      );
    case 'c23:crosswalk':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#334155" />
          <Rect x="14" y="14" width="36" height="6" rx="1" fill="#FFFFFF" />
          <Rect x="14" y="25" width="36" height="6" rx="1" fill="#FFFFFF" />
          <Rect x="14" y="36" width="36" height="6" rx="1" fill="#FFFFFF" />
          <Rect x="14" y="47" width="36" height="6" rx="1" fill="#FFFFFF" />
        </Svg>
      );
    case 'c23:parking_lot':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="14" y="14" width="36" height="36" rx="6" fill="#2563EB" />
          <SvgText x="32" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="800">
            P
          </SvgText>
        </Svg>
      );

    // =========================================================================
    // CATEGORY 24: MAPS & DIRECTIONS (50 bespoke vector graphics)
    // =========================================================================
    case 'c24:map':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M10 18 L24 14 V46 L10 50 Z" fill="#A7F3D0" />
          <Path d="M24 14 L40 18 V50 L24 46 Z" fill="#BAE6FD" />
          <Path d="M40 18 L54 14 V46 L40 50 Z" fill="#FEF3C7" />
          <Circle cx="32" cy="28" r="4" fill="#DC2626" />
        </Svg>
      );
    case 'c24:globe':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Circle cx="32" cy="28" r="16" fill="#0284C7" />
          <Circle cx="26" cy="24" r="6" fill="#22C55E" />
          <Circle cx="37" cy="33" r="5" fill="#22C55E" />
          <Path d="M24 47 H40 M32 44 V47" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        </Svg>
      );
    case 'c24:compass':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Circle cx="32" cy="32" r="18" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          <Path d="M32 18 L37 32 H27 Z" fill="#DC2626" />
          <Path d="M32 46 L37 32 H27 Z" fill="#0369A1" />
        </Svg>
      );
    case 'c24:north':
      return <ArrowDirTile size={size} bg="#E7F4F2" color="#0F766E" label="N" angle={0} />;
    case 'c24:south':
      return <ArrowDirTile size={size} bg="#E8F3FA" color="#0369A1" label="S" angle={180} />;
    case 'c24:east':
      return <ArrowDirTile size={size} bg="#FEF3C7" color="#D97706" label="E" angle={90} />;
    case 'c24:west':
      return <ArrowDirTile size={size} bg="#F2EDFD" color="#6D28D9" label="W" angle={270} />;
    case 'c24:northeast':
      return <ArrowDirTile size={size} bg="#ECFDF5" color="#16A34A" label="NE" angle={45} />;
    case 'c24:northwest':
      return <ArrowDirTile size={size} bg="#FFF7ED" color="#EA580C" label="NW" angle={315} />;
    case 'c24:left':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M46 32 H18 M27 22 L17 32 L27 42" fill="none" stroke="#0369A1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:right':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M18 32 H46 M37 22 L47 32 L37 42" fill="none" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:straight':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M32 50 V16 M23 25 L32 15 L41 25" fill="none" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:turn_left':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M42 48 V26 H18 M26 19 L17 26 L26 33" fill="none" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:turn_right':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E7F4F2" />
          <Path d="M22 48 V26 H46 M38 19 L47 26 L38 33" fill="none" stroke="#0F766E" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:uturn':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Path d="M42 46 V24 A10 10 0 0 0 22 24 V42 M16 36 L22 44 L28 36" fill="none" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:up':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Path d="M32 14 L46 32 H37 V50 H27 V32 H18 Z" fill="#0284C7" />
        </Svg>
      );
    case 'c24:down':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M32 50 L46 32 H37 V14 H27 V32 H18 Z" fill="#DC2626" />
        </Svg>
      );
    case 'c24:forward':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M22 20 L34 32 L22 44 M34 20 L46 32 L34 44" fill="none" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:backward':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M30 20 L18 32 L30 44 M42 20 L30 32 L42 44" fill="none" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:near':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="24" cy="32" r="7" fill="#0F766E" />
          <Circle cx="40" cy="32" r="7" fill="#0284C7" />
        </Svg>
      );
    case 'c24:far':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="15" cy="32" r="5" fill="#0F766E" />
          <Line x1="23" y1="32" x2="41" y2="32" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="3 3" />
          <Circle cx="49" cy="32" r="5" fill="#DC2626" />
        </Svg>
      );
    case 'c24:inside':
      return <PositionBoxTile size={size} bg="#E7F4F2" mode="inside" />;
    case 'c24:outside':
      return <PositionBoxTile size={size} bg="#E8F3FA" mode="outside" />;
    case 'c24:above':
      return <PositionBoxTile size={size} bg="#E0F2FE" mode="above" />;
    case 'c24:below':
      return <PositionBoxTile size={size} bg="#FEF3C7" mode="below" />;
    case 'c24:beside':
      return <PositionBoxTile size={size} bg="#ECFDF5" mode="beside" />;
    case 'c24:between':
      return <PositionBoxTile size={size} bg="#F2EDFD" mode="between" />;
    case 'c24:behind':
      return <PositionBoxTile size={size} bg="#F1F5F9" mode="behind" />;
    case 'c24:in_front':
      return <PositionBoxTile size={size} bg="#FFF7ED" mode="in_front" />;
    case 'c24:across':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="25" y="10" width="14" height="44" fill="#38BDF8" />
          <Path d="M12 32 H52 M45 26 L52 32 L45 38" fill="none" stroke="#1E293B" strokeWidth="3.8" strokeLinecap="round" />
        </Svg>
      );
    case 'c24:through':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F2EDFD" />
          <Rect x="24" y="14" width="16" height="36" rx="4" fill="#8B5CF6" />
          <Path d="M10 32 H54 M47 26 L54 32 L47 38" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c24:around':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Circle cx="32" cy="32" r="7" fill="#0F766E" />
          <Path d="M32 14 A18 18 0 1 1 16 24 M14 16 V24 H22" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'c24:bridge':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="10" y="34" width="44" height="6" rx="2" fill="#475569" />
          <Path d="M18 34 L22 18 L32 34 L42 18 L46 34" fill="none" stroke="#DC2626" strokeWidth="2.8" />
          <Rect x="10" y="45" width="44" height="7" fill="#0284C7" />
        </Svg>
      );
    case 'c24:tunnel':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M10 48 L32 14 L54 48 Z" fill="#64748B" />
          <Path d="M23 48 V36 A9 9 0 0 1 41 36 V48 Z" fill="#0F172A" />
        </Svg>
      );
    case 'c24:overpass':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#F1F5F9" />
          <Rect x="24" y="10" width="16" height="44" fill="#64748B" />
          <Rect x="10" y="25" width="44" height="14" fill="#0369A1" stroke="#FFFFFF" strokeWidth="2" />
        </Svg>
      );
    case 'c24:crossroads':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Rect x="26" y="10" width="12" height="44" rx="2" fill="#D97706" />
          <Rect x="10" y="26" width="44" height="12" rx="2" fill="#D97706" />
        </Svg>
      );
    case 'c24:path':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Path d="M16 52 C14 34 46 38 44 12" fill="none" stroke="#D97706" strokeWidth="9" strokeLinecap="round" />
        </Svg>
      );
    case 'c24:trail':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Path d="M14 48 Q26 20 38 36 T52 16" fill="none" stroke="#15803D" strokeWidth="4" strokeDasharray="5 4" strokeLinecap="round" />
          <Circle cx="52" cy="16" r="4" fill="#DC2626" />
        </Svg>
      );
    case 'c24:route':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Path d="M18 46 H38 V20 H48" fill="none" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
          <Circle cx="18" cy="46" r="5" fill="#16A34A" />
          <Circle cx="48" cy="20" r="5" fill="#DC2626" />
        </Svg>
      );
    case 'c24:detour':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FFF7ED" />
          <Path d="M32 10 L54 32 L32 54 L10 32 Z" fill="#F97316" />
          <Path d="M22 32 H42 M36 26 L42 32 L36 38" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </Svg>
      );
    case 'c24:location_pin':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEE2E2" />
          <Path d="M32 12 C22 12 16 20 16 29 C16 40 32 52 32 52 C32 52 48 40 48 29 C48 20 42 12 32 12 Z" fill="#DC2626" />
          <Circle cx="32" cy="28" r="6" fill="#FFFFFF" />
        </Svg>
      );
    case 'c24:gps':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <Rect x="12" y="14" width="40" height="36" rx="6" fill="#1E293B" />
          <Path d="M24 38 L32 22 L40 38 L32 34 Z" fill="#38BDF8" />
        </Svg>
      );
    case 'c24:distance':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Circle cx="16" cy="32" r="5" fill="#0369A1" />
          <Circle cx="48" cy="32" r="5" fill="#0369A1" />
          <Line x1="21" y1="32" x2="43" y2="32" stroke="#0369A1" strokeWidth="3" strokeDasharray="4 3" />
        </Svg>
      );
    case 'c24:mile':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="12" y="18" width="40" height="28" rx="5" fill="#15803D" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
            5 MI
          </SvgText>
        </Svg>
      );
    case 'c24:kilometer':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="12" y="18" width="40" height="28" rx="5" fill="#1D4ED8" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
            10 KM
          </SvgText>
        </Svg>
      );
    case 'c24:border':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <Rect x="12" y="16" width="19" height="32" rx="3" fill="#A7F3D0" />
          <Rect x="33" y="16" width="19" height="32" rx="3" fill="#FDE68A" />
          <Line x1="32" y1="12" x2="32" y2="52" stroke="#DC2626" strokeWidth="3" strokeDasharray="4 4" />
        </Svg>
      );
    case 'c24:exit':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <Rect x="10" y="18" width="44" height="28" rx="5" fill="#16A34A" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
            EXIT
          </SvgText>
        </Svg>
      );
    case 'c24:entrance':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6FF" />
          <Rect x="10" y="18" width="44" height="28" rx="5" fill="#2563EB" />
          <SvgText x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
            IN
          </SvgText>
        </Svg>
      );
    case 'c24:signpost':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#EFF6E3" />
          <Line x1="32" y1="12" x2="32" y2="52" stroke="#78350F" strokeWidth="4" />
          <Path d="M16 18 H46 L52 23 L46 28 H16 Z" fill="#D97706" />
          <Path d="M48 32 H18 L12 37 L18 42 H48 Z" fill="#0F766E" />
        </Svg>
      );
    case 'c24:destination':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Rect width="64" height="64" rx="16" fill="#E8F3FA" />
          <Line x1="18" y1="14" x2="18" y2="52" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <Rect x="20" y="16" width="28" height="18" rx="2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <Rect x="20" y="16" width="14" height="9" fill="#0F172A" />
          <Rect x="34" y="25" width="14" height="9" fill="#0F172A" />
        </Svg>
      );
    default:
      return <ArrowDirTile size={size} bg="#E7F4F2" color="#0F766E" label="N" angle={0} />;
  }
};
