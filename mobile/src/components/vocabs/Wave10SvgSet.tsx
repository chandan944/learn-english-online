import React, { memo } from 'react';
import { WaveTileBg } from './WaveTileBg';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Polyline,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

export const Wave10WordSvg: React.FC<{ svgKey: string; size?: number }> = memo(({
  svgKey,
  size = 56,
}) => {
  const renderIcon = () => {
    switch (svgKey) {
      // ============================================================
      // CAT 28: TECH & MEDIA (50)
      // ============================================================
      case 'c28:phone':
        return (
          <G>
            <Path d="M18 16 C12 22 14 38 26 48 C34 55 46 52 50 45 L42 37 L36 42 C31 39 25 33 22 28 L27 22 Z" fill="#0F766E" stroke="#134E4A" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M36 14 Q48 14 48 26" fill="none" stroke="#14B8A6" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M36 20 Q42 20 42 26" fill="none" stroke="#14B8A6" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c28:smartphone':
        return (
          <G>
            <Rect x="18" y="9" width="28" height="46" rx="5" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Rect x="21" y="14" width="22" height="33" rx="2" fill="#38BDF8" />
            <Rect x="25" y="19" width="6" height="6" rx="1.5" fill="#FFFFFF" />
            <Rect x="34" y="19" width="6" height="6" rx="1.5" fill="#FDE047" />
            <Rect x="25" y="28" width="6" height="6" rx="1.5" fill="#34D399" />
            <Rect x="34" y="28" width="6" height="6" rx="1.5" fill="#F472B6" />
            <Circle cx="32" cy="51" r="2" fill="#94A3B8" />
          </G>
        );
      case 'c28:tablet':
        return (
          <G>
            <Rect x="12" y="12" width="40" height="40" rx="5" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Rect x="16" y="16" width="32" height="30" rx="2" fill="#E0F2FE" />
            <Circle cx="32" cy="49" r="1.8" fill="#CBD5E1" />
            <Rect x="21" y="22" width="22" height="7" rx="2" fill="#0F766E" />
            <Line x1="21" y1="35" x2="42" y2="35" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c28:laptop':
        return (
          <G>
            <Rect x="14" y="15" width="36" height="24" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Rect x="18" y="19" width="28" height="16" fill="#38BDF8" />
            <Polygon points="8,42 14,39 50,39 56,42 53,48 11,48" fill="#94A3B8" stroke="#475569" strokeWidth="1.8" />
            <Line x1="26" y1="44" x2="38" y2="44" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c28:computer':
        return (
          <G>
            <Rect x="10" y="14" width="30" height="23" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Rect x="14" y="18" width="22" height="15" fill="#14B8A6" />
            <Line x1="25" y1="37" x2="25" y2="44" stroke="#475569" strokeWidth="3.5" />
            <Line x1="16" y1="45" x2="34" y2="45" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
            <Rect x="43" y="15" width="12" height="33" rx="2" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
            <Circle cx="49" cy="40" r="2.2" fill="#4ADE80" />
          </G>
        );
      case 'c28:desktop':
        return (
          <G>
            <Rect x="12" y="13" width="40" height="27" rx="3" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            <Rect x="16" y="17" width="32" height="19" fill="#0EA5E9" />
            <Line x1="32" y1="40" x2="32" y2="48" stroke="#475569" strokeWidth="4" />
            <Line x1="20" y1="50" x2="44" y2="50" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c28:monitor':
        return (
          <G>
            <Rect x="10" y="15" width="44" height="29" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Rect x="14" y="19" width="36" height="21" fill="#E0F2FE" />
            <Polyline points="18,34 26,25 34,29 45,21" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
            <Polygon points="27,44 37,44 40,51 24,51" fill="#475569" />
          </G>
        );
      case 'c28:screen':
        return (
          <G>
            <Rect x="12" y="14" width="40" height="32" rx="4" fill="#0F766E" stroke="#134E4A" strokeWidth="2.5" />
            <Polygon points="20,24 28,19 28,29" fill="#FFFFFF" />
            <Rect x="32" y="21" width="14" height="4" rx="1.5" fill="#99F6E4" />
            <Rect x="20" y="34" width="24" height="4" rx="1.5" fill="#5EEAD4" />
          </G>
        );
      case 'c28:keyboard':
        return (
          <G>
            <Rect x="9" y="21" width="46" height="22" rx="4" fill="#334155" stroke="#0F172A" strokeWidth="2" />
            <Rect x="14" y="26" width="5" height="4" rx="1" fill="#F8FAFC" />
            <Rect x="21" y="26" width="5" height="4" rx="1" fill="#F8FAFC" />
            <Rect x="28" y="26" width="5" height="4" rx="1" fill="#F8FAFC" />
            <Rect x="35" y="26" width="5" height="4" rx="1" fill="#F8FAFC" />
            <Rect x="42" y="26" width="8" height="4" rx="1" fill="#38BDF8" />
            <Rect x="18" y="34" width="28" height="4" rx="1" fill="#CBD5E1" />
          </G>
        );
      case 'c28:mouse':
        return (
          <G>
            <Rect x="20" y="14" width="24" height="38" rx="12" fill="#F8FAFC" stroke="#334155" strokeWidth="2.2" />
            <Line x1="20" y1="30" x2="44" y2="30" stroke="#94A3B8" strokeWidth="1.8" />
            <Line x1="32" y1="14" x2="32" y2="30" stroke="#94A3B8" strokeWidth="1.8" />
            <Rect x="30" y="20" width="4" height="7" rx="2" fill="#0F766E" />
          </G>
        );
      case 'c28:touchpad':
        return (
          <G>
            <Rect x="12" y="18" width="40" height="28" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="2.2" />
            <Line x1="32" y1="38" x2="32" y2="46" stroke="#94A3B8" strokeWidth="1.8" />
            <Line x1="12" y1="38" x2="52" y2="38" stroke="#94A3B8" strokeWidth="1.5" />
            <Polygon points="28,24 38,31 32,32 29,37" fill="#0F766E" />
          </G>
        );
      case 'c28:webcam':
        return (
          <G>
            <Circle cx="32" cy="27" r="15" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Circle cx="32" cy="27" r="7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.8" />
            <Circle cx="34" cy="25" r="2" fill="#FFFFFF" />
            <Polygon points="24,42 40,42 44,51 20,51" fill="#475569" />
          </G>
        );
      case 'c28:camera':
        return (
          <G>
            <Rect x="11" y="20" width="42" height="30" rx="5" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
            <Polygon points="24,20 27,13 37,13 40,20" fill="#14B8A6" stroke="#134E4A" strokeWidth="1.8" />
            <Circle cx="32" cy="35" r="10" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2.5" />
            <Circle cx="32" cy="35" r="4.5" fill="#38BDF8" />
          </G>
        );
      case 'c28:microphone':
        return (
          <G>
            <Rect x="25" y="10" width="14" height="24" rx="7" fill="#475569" stroke="#1E293B" strokeWidth="2" />
            <Line x1="25" y1="19" x2="39" y2="19" stroke="#CBD5E1" strokeWidth="1.8" />
            <Path d="M19 25 C19 39 45 39 45 25" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="32" y1="36" x2="32" y2="52" stroke="#1E293B" strokeWidth="3" />
            <Line x1="22" y1="52" x2="42" y2="52" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c28:headphones':
        return (
          <G>
            <Path d="M15 36 V31 A17 17 0 0 1 49 31 V36" fill="none" stroke="#0F766E" strokeWidth="4.5" strokeLinecap="round" />
            <Rect x="11" y="33" width="9" height="17" rx="4" fill="#14B8A6" stroke="#134E4A" strokeWidth="2" />
            <Rect x="44" y="33" width="9" height="17" rx="4" fill="#14B8A6" stroke="#134E4A" strokeWidth="2" />
          </G>
        );
      case 'c28:earbuds':
        return (
          <G>
            <Rect x="12" y="18" width="40" height="30" rx="10" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
            <Circle cx="24" cy="30" r="5" fill="#0F766E" />
            <Rect x="22" y="33" width="4" height="9" rx="2" fill="#0F766E" />
            <Circle cx="40" cy="30" r="5" fill="#0F766E" />
            <Rect x="38" y="33" width="4" height="9" rx="2" fill="#0F766E" />
          </G>
        );
      case 'c28:smartwatch':
        return (
          <G>
            <Rect x="24" y="8" width="16" height="12" rx="2" fill="#0F766E" />
            <Rect x="24" y="44" width="16" height="12" rx="2" fill="#0F766E" />
            <Rect x="18" y="18" width="28" height="28" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Circle cx="32" cy="32" r="8" fill="#14B8A6" />
            <Line x1="32" y1="32" x2="32" y2="27" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="36" y2="32" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c28:charger':
        return (
          <G>
            <Rect x="22" y="22" width="20" height="20" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
            <Line x1="27" y1="12" x2="27" y2="22" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="37" y1="12" x2="37" y2="22" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="42" x2="32" y2="54" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
            <Polygon points="33,26 28,33 32,33 30,38 36,31 32,31" fill="#FACC15" />
          </G>
        );
      case 'c28:battery':
        return (
          <G>
            <Rect x="12" y="21" width="37" height="22" rx="4" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.2" />
            <Rect x="49" y="27" width="5" height="10" rx="1.5" fill="#1E293B" />
            <Rect x="16" y="25" width="24" height="14" rx="2" fill="#22C55E" />
          </G>
        );
      case 'c28:cable':
        return (
          <G>
            <Path d="M16 48 C16 24 48 40 48 16" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
            <Rect x="12" y="45" width="8" height="9" rx="2" fill="#334155" />
            <Rect x="44" y="10" width="8" height="9" rx="2" fill="#334155" />
          </G>
        );
      case 'c28:usb_drive':
        return (
          <G>
            <Rect x="22" y="21" width="20" height="32" rx="4" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
            <Rect x="25" y="11" width="14" height="10" rx="1.5" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
            <Circle cx="29" cy="16" r="1.5" fill="#334155" />
            <Circle cx="35" cy="16" r="1.5" fill="#334155" />
          </G>
        );
      case 'c28:wifi':
        return (
          <G>
            <Path d="M13 26 Q32 10 51 26" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
            <Path d="M20 34 Q32 23 44 34" fill="none" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
            <Path d="M27 42 Q32 37 37 42" fill="none" stroke="#2DD4BF" strokeWidth="4" strokeLinecap="round" />
            <Circle cx="32" cy="49" r="3.5" fill="#0F766E" />
          </G>
        );
      case 'c28:router':
        return (
          <G>
            <Line x1="19" y1="30" x2="15" y2="12" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <Line x1="45" y1="30" x2="49" y2="12" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
            <Rect x="10" y="30" width="44" height="18" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Circle cx="20" cy="39" r="2.2" fill="#22C55E" />
            <Circle cx="28" cy="39" r="2.2" fill="#38BDF8" />
            <Circle cx="36" cy="39" r="2.2" fill="#FACC15" />
          </G>
        );
      case 'c28:signal':
        return (
          <G>
            <Rect x="14" y="40" width="7" height="11" rx="2" fill="#14B8A6" />
            <Rect x="24" y="32" width="7" height="19" rx="2" fill="#0D9488" />
            <Rect x="34" y="23" width="7" height="28" rx="2" fill="#0F766E" />
            <Rect x="44" y="14" width="7" height="37" rx="2" fill="#115E59" />
          </G>
        );
      case 'c28:internet':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
            <Ellipse cx="32" cy="32" rx="9" ry="20" fill="none" stroke="#0284C7" strokeWidth="2" />
            <Line x1="12" y1="32" x2="52" y2="32" stroke="#0284C7" strokeWidth="2" />
            <Line x1="15" y1="22" x2="49" y2="22" stroke="#0284C7" strokeWidth="1.6" />
            <Line x1="15" y1="42" x2="49" y2="42" stroke="#0284C7" strokeWidth="1.6" />
          </G>
        );
      case 'c28:website':
        return (
          <G>
            <Rect x="10" y="14" width="44" height="36" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
            <Rect x="10" y="14" width="44" height="9" rx="3" fill="#0F766E" />
            <Circle cx="16" cy="18.5" r="1.5" fill="#FDE047" />
            <Circle cx="21" cy="18.5" r="1.5" fill="#4ADE80" />
            <Rect x="16" y="28" width="32" height="7" rx="2" fill="#CCFBF1" />
            <Line x1="16" y1="42" x2="38" y2="42" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c28:browser':
        return (
          <G>
            <Rect x="10" y="15" width="44" height="34" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
            <Path d="M12 24 H27 L31 15 H16 Z" fill="#0284C7" />
            <Line x1="14" y1="24" x2="52" y2="24" stroke="#CBD5E1" strokeWidth="2" />
            <Circle cx="32" cy="37" r="7" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
          </G>
        );
      case 'c28:app':
        return (
          <G>
            <Rect x="14" y="14" width="36" height="36" rx="9" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
            <Polygon points="26,23 42,32 26,41" fill="#FFFFFF" />
          </G>
        );
      case 'c28:software':
        return (
          <G>
            <Rect x="12" y="14" width="40" height="36" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Polyline points="23,26 17,32 23,38" fill="none" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <Polyline points="41,26 47,32 41,38" fill="none" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <Line x1="35" y1="23" x2="29" y2="41" stroke="#2DD4BF" strokeWidth="2.4" strokeLinecap="round" />
          </G>
        );
      case 'c28:download':
        return (
          <G>
            <Line x1="32" y1="12" x2="32" y2="38" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
            <Polyline points="21,29 32,40 43,29" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M14 42 V50 H50 V42" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c28:upload':
        return (
          <G>
            <Line x1="32" y1="40" x2="32" y2="14" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
            <Polyline points="21,24 32,13 43,24" fill="none" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <Path d="M14 42 V50 H50 V42" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c28:search':
        return (
          <G>
            <Circle cx="27" cy="27" r="13" fill="#E0F2FE" stroke="#0F766E" strokeWidth="3.2" />
            <Line x1="37" y1="37" x2="51" y2="51" stroke="#0F766E" strokeWidth="4.5" strokeLinecap="round" />
          </G>
        );
      case 'c28:click':
        return (
          <G>
            <Polygon points="20,14 44,32 32,35 28,47" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
            <Circle cx="20" cy="14" r="6" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />
          </G>
        );
      case 'c28:scroll':
        return (
          <G>
            <Rect x="22" y="10" width="20" height="44" rx="10" fill="#F1F5F9" stroke="#334155" strokeWidth="2" />
            <Polyline points="27,22 32,16 37,22" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
            <Polyline points="27,42 32,48 37,42" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c28:type':
        return (
          <G>
            <Rect x="10" y="16" width="44" height="32" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
            <SvgText x="23" y="37" fontSize="14" fontWeight="bold" fill="#0F766E" textAnchor="middle">
              Aa
            </SvgText>
            <Line x1="38" y1="23" x2="38" y2="41" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c28:copy':
        return (
          <G>
            <Rect x="14" y="18" width="24" height="30" rx="3" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Rect x="24" y="12" width="24" height="30" rx="3" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
            <Line x1="29" y1="22" x2="43" y2="22" stroke="#0F766E" strokeWidth="2" />
            <Line x1="29" y1="29" x2="40" y2="29" stroke="#94A3B8" strokeWidth="2" />
          </G>
        );
      case 'c28:paste':
        return (
          <G>
            <Rect x="14" y="14" width="32" height="38" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Rect x="23" y="10" width="14" height="7" rx="2" fill="#94A3B8" />
            <Rect x="20" y="21" width="24" height="27" rx="2" fill="#FFFFFF" />
          </G>
        );
      case 'c28:backup':
        return (
          <G>
            <Path d="M18 42 H47 A9 9 0 0 0 46 25 A12 12 0 0 0 23 23 A8 8 0 0 0 18 42 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
            <Polyline points="26,33 32,26 38,33" fill="none" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" />
            <Line x1="32" y1="27" x2="32" y2="39" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" />
          </G>
        );
      case 'c28:delete':
        return (
          <G>
            <Line x1="16" y1="19" x2="48" y2="19" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <Rect x="26" y="13" width="12" height="6" rx="1.5" fill="#DC2626" />
            <Polygon points="19,19 45,19 42,51 22,51" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
            <Line x1="28" y1="27" x2="28" y2="43" stroke="#DC2626" strokeWidth="2.2" />
            <Line x1="36" y1="27" x2="36" y2="43" stroke="#DC2626" strokeWidth="2.2" />
          </G>
        );
      case 'c28:update':
        return (
          <G>
            <Path d="M46 26 A16 16 0 1 0 47 38" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
            <Polygon points="48,18 49,30 38,27" fill="#0F766E" />
          </G>
        );
      case 'c28:password':
        return (
          <G>
            <Rect x="10" y="22" width="44" height="20" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Circle cx="19" cy="32" r="3" fill="#4ADE80" />
            <Circle cx="28" cy="32" r="3" fill="#4ADE80" />
            <Circle cx="37" cy="32" r="3" fill="#4ADE80" />
            <Circle cx="46" cy="32" r="3" fill="#4ADE80" />
          </G>
        );
      case 'c28:username':
        return (
          <G>
            <Rect x="11" y="18" width="42" height="28" rx="5" fill="#ECFDF5" stroke="#0F766E" strokeWidth="2" />
            <SvgText x="32" y="37" fontSize="14" fontWeight="bold" fill="#0F766E" textAnchor="middle">
              @user
            </SvgText>
          </G>
        );
      case 'c28:profile':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.2" />
            <Circle cx="32" cy="25" r="7" fill="#0F766E" />
            <Path d="M20 46 C20 37 44 37 44 46 Z" fill="#0F766E" />
          </G>
        );
      case 'c28:notification':
        return (
          <G>
            <Path d="M18 41 H46 L42 35 V26 A10 10 0 0 0 22 26 V35 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="32" cy="46" r="4" fill="#92400E" />
            <Circle cx="44" cy="18" r="6" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
          </G>
        );
      case 'c28:message':
        return (
          <G>
            <Rect x="11" y="15" width="42" height="28" rx="7" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
            <Polygon points="20,43 16,52 29,43" fill="#0F766E" />
            <Circle cx="24" cy="29" r="2.5" fill="#FFFFFF" />
            <Circle cx="32" cy="29" r="2.5" fill="#FFFFFF" />
            <Circle cx="40" cy="29" r="2.5" fill="#FFFFFF" />
          </G>
        );
      case 'c28:video':
        return (
          <G>
            <Rect x="11" y="18" width="32" height="28" rx="4" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" />
            <Polygon points="43,27 54,20 54,44 43,37" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2" />
          </G>
        );
      case 'c28:podcast':
        return (
          <G>
            <Circle cx="32" cy="29" r="6" fill="#6D28D9" />
            <Path d="M21 38 A13 13 0 1 1 43 38" fill="none" stroke="#6D28D9" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M15 44 A20 20 0 1 1 49 44" fill="none" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" />
            <Line x1="32" y1="35" x2="32" y2="52" stroke="#6D28D9" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c28:radio':
        return (
          <G>
            <Line x1="18" y1="22" x2="42" y2="11" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
            <Rect x="12" y="22" width="40" height="28" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="24" cy="36" r="7" fill="#1E293B" />
            <Rect x="36" y="30" width="11" height="6" rx="1" fill="#FEF3C7" />
            <Circle cx="44" cy="43" r="3" fill="#FFFFFF" />
          </G>
        );
      case 'c28:newspaper':
        return (
          <G>
            <Rect x="12" y="14" width="40" height="36" rx="3" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
            <Rect x="17" y="19" width="30" height="6" fill="#1E293B" />
            <Rect x="17" y="29" width="14" height="12" fill="#94A3B8" />
            <Line x1="35" y1="31" x2="46" y2="31" stroke="#475569" strokeWidth="2" />
            <Line x1="35" y1="37" x2="46" y2="37" stroke="#475569" strokeWidth="2" />
            <Line x1="17" y1="45" x2="46" y2="45" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c28:magazine':
        return (
          <G>
            <Rect x="16" y="11" width="32" height="42" rx="3" fill="#EC4899" stroke="#831843" strokeWidth="2" />
            <Rect x="21" y="16" width="22" height="6" fill="#FFFFFF" />
            <Circle cx="32" cy="35" r="9" fill="#FDE047" />
          </G>
        );

      // ============================================================
      // CAT 29: ANIMALS & OCEAN (50)
      // ============================================================
      case 'c29:dog':
        return (
          <G>
            <Ellipse cx="18" cy="27" rx="5" ry="10" fill="#92400E" />
            <Ellipse cx="46" cy="27" rx="5" ry="10" fill="#92400E" />
            <Circle cx="32" cy="32" r="14" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
            <Circle cx="27" cy="29" r="2.2" fill="#0F172A" />
            <Circle cx="37" cy="29" r="2.2" fill="#0F172A" />
            <Ellipse cx="32" cy="36" rx="4" ry="3" fill="#0F172A" />
          </G>
        );
      case 'c29:puppy':
        return (
          <G>
            <Ellipse cx="19" cy="29" rx="5" ry="8" fill="#B45309" />
            <Ellipse cx="45" cy="29" rx="5" ry="8" fill="#B45309" />
            <Circle cx="32" cy="34" r="12" fill="#FDE047" stroke="#92400E" strokeWidth="2" />
            <Circle cx="28" cy="32" r="2" fill="#0F172A" />
            <Circle cx="36" cy="32" r="2" fill="#0F172A" />
            <Circle cx="32" cy="37" r="2.5" fill="#0F172A" />
            <Path d="M30 40 Q32 45 34 40" fill="#F43F5E" />
          </G>
        );
      case 'c29:cat':
        return (
          <G>
            <Polygon points="17,27 19,14 29,22" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
            <Polygon points="47,27 45,14 35,22" fill="#CBD5E1" stroke="#475569" strokeWidth="1.8" />
            <Circle cx="32" cy="34" r="14" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
            <Circle cx="27" cy="32" r="2" fill="#0F172A" />
            <Circle cx="37" cy="32" r="2" fill="#0F172A" />
            <Polygon points="30,36 34,36 32,39" fill="#EC4899" />
            <Line x1="13" y1="35" x2="22" y2="36" stroke="#64748B" strokeWidth="1.5" />
            <Line x1="42" y1="36" x2="51" y2="35" stroke="#64748B" strokeWidth="1.5" />
          </G>
        );
      case 'c29:kitten':
        return (
          <G>
            <Polygon points="20,28 21,17 30,24" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" />
            <Polygon points="44,28 43,17 34,24" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" />
            <Circle cx="32" cy="35" r="12" fill="#FFEDD5" stroke="#9A3412" strokeWidth="1.8" />
            <Circle cx="28" cy="33" r="2" fill="#0F172A" />
            <Circle cx="36" cy="33" r="2" fill="#0F172A" />
            <Circle cx="32" cy="38" r="1.8" fill="#F43F5E" />
          </G>
        );
      case 'c29:rabbit':
        return (
          <G>
            <Ellipse cx="26" cy="19" rx="4" ry="11" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.8" />
            <Ellipse cx="38" cy="19" rx="4" ry="11" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="32" cy="38" r="13" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
            <Circle cx="28" cy="36" r="2" fill="#0F172A" />
            <Circle cx="36" cy="36" r="2" fill="#0F172A" />
            <Circle cx="32" cy="41" r="2.2" fill="#EC4899" />
          </G>
        );
      case 'c29:hamster':
        return (
          <G>
            <Circle cx="21" cy="23" r="4" fill="#F59E0B" />
            <Circle cx="43" cy="23" r="4" fill="#F59E0B" />
            <Circle cx="32" cy="35" r="15" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
            <Circle cx="24" cy="37" r="4" fill="#FCA5A5" />
            <Circle cx="40" cy="37" r="4" fill="#FCA5A5" />
            <Circle cx="27" cy="31" r="2" fill="#0F172A" />
            <Circle cx="37" cy="31" r="2" fill="#0F172A" />
            <Circle cx="32" cy="35" r="2" fill="#92400E" />
          </G>
        );
      case 'c29:horse':
        return (
          <G>
            <Polygon points="23,19 27,10 31,19" fill="#92400E" />
            <Path d="M18 48 V28 C18 18 35 16 47 26 L44 35 L33 34 V48 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="35" cy="24" r="2" fill="#0F172A" />
          </G>
        );
      case 'c29:cow':
        return (
          <G>
            <Path d="M18 18 Q13 13 17 24" fill="none" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M46 18 Q51 13 47 24" fill="none" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
            <Rect x="18" y="18" width="28" height="24" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Circle cx="26" cy="26" r="4" fill="#1E293B" />
            <Ellipse cx="32" cy="40" rx="13" ry="7" fill="#FBCFE8" stroke="#9D174D" strokeWidth="1.6" />
            <Circle cx="28" cy="40" r="1.5" fill="#9D174D" />
            <Circle cx="36" cy="40" r="1.5" fill="#9D174D" />
          </G>
        );
      case 'c29:sheep':
        return (
          <G>
            <Circle cx="24" cy="24" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="38" cy="24" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="21" cy="36" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Circle cx="41" cy="36" r="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
            <Ellipse cx="32" cy="34" rx="8" ry="10" fill="#1E293B" />
            <Circle cx="29" cy="32" r="1.8" fill="#FFFFFF" />
            <Circle cx="35" cy="32" r="1.8" fill="#FFFFFF" />
          </G>
        );
      case 'c29:goat':
        return (
          <G>
            <Path d="M25 20 Q20 10 15 16" fill="none" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
            <Path d="M39 20 Q44 10 49 16" fill="none" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
            <Polygon points="22,22 42,22 36,44 28,44" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
            <Polygon points="30,44 34,44 32,52" fill="#94A3B8" />
            <Circle cx="28" cy="29" r="2" fill="#0F172A" />
            <Circle cx="36" cy="29" r="2" fill="#0F172A" />
          </G>
        );
      case 'c29:pig':
        return (
          <G>
            <Circle cx="20" cy="22" r="5" fill="#F472B6" />
            <Circle cx="44" cy="22" r="5" fill="#F472B6" />
            <Circle cx="32" cy="34" r="15" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
            <Ellipse cx="32" cy="37" rx="6" ry="4.5" fill="#F472B6" stroke="#9D174D" strokeWidth="1.5" />
            <Circle cx="30" cy="37" r="1.3" fill="#831843" />
            <Circle cx="34" cy="37" r="1.3" fill="#831843" />
            <Circle cx="25" cy="30" r="2" fill="#0F172A" />
            <Circle cx="39" cy="30" r="2" fill="#0F172A" />
          </G>
        );
      case 'c29:rooster':
        return (
          <G>
            <Circle cx="28" cy="14" r="4" fill="#EF4444" />
            <Circle cx="34" cy="13" r="4.5" fill="#EF4444" />
            <Circle cx="32" cy="27" r="11" fill="#FDE047" stroke="#92400E" strokeWidth="2" />
            <Polygon points="42,25 51,28 42,31" fill="#F97316" />
            <Path d="M20 38 C20 52 44 52 44 38 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          </G>
        );
      case 'c29:duck':
        return (
          <G>
            <Circle cx="26" cy="22" r="8" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
            <Polygon points="19,22 10,25 19,28" fill="#F59E0B" />
            <Ellipse cx="35" cy="40" rx="15" ry="10" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
          </G>
        );
      case 'c29:goose':
        return (
          <G>
            <Path d="M26 38 C24 22 28 14 22 14" fill="none" stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" />
            <Circle cx="22" cy="14" r="4" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
            <Polygon points="18,14 11,16 18,18" fill="#F97316" />
            <Ellipse cx="36" cy="42" rx="14" ry="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          </G>
        );
      case 'c29:bird':
        return (
          <G>
            <Circle cx="32" cy="34" r="12" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
            <Polygon points="43,31 51,34 43,37" fill="#F59E0B" />
            <Path d="M20 30 Q29 19 35 28" fill="#0284C7" />
            <Circle cx="36" cy="31" r="2" fill="#0F172A" />
          </G>
        );
      case 'c29:eagle':
        return (
          <G>
            <Path d="M10 24 Q24 14 32 28 Q40 14 54 24 L42 36 H22 Z" fill="#78350F" stroke="#451A03" strokeWidth="2" />
            <Circle cx="32" cy="31" r="6" fill="#FFFFFF" />
            <Polygon points="30,32 34,32 32,38" fill="#FACC15" />
          </G>
        );
      case 'c29:owl':
        return (
          <G>
            <Ellipse cx="32" cy="35" rx="16" ry="18" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Circle cx="25" cy="27" r="6" fill="#FFFFFF" />
            <Circle cx="39" cy="27" r="6" fill="#FFFFFF" />
            <Circle cx="25" cy="27" r="2.5" fill="#0F172A" />
            <Circle cx="39" cy="27" r="2.5" fill="#0F172A" />
            <Polygon points="30,32 34,32 32,37" fill="#FACC15" />
          </G>
        );
      case 'c29:parrot':
        return (
          <G>
            <Path d="M22 48 V26 C22 14 40 14 40 28 V48 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Polygon points="39,20 48,24 39,28" fill="#FACC15" />
            <Ellipse cx="31" cy="36" rx="5" ry="10" fill="#2563EB" />
            <Circle cx="33" cy="21" r="2" fill="#0F172A" />
          </G>
        );
      case 'c29:penguin':
        return (
          <G>
            <Ellipse cx="32" cy="35" rx="14" ry="19" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
            <Ellipse cx="32" cy="38" rx="9" ry="13" fill="#FFFFFF" />
            <Polygon points="29,25 35,25 32,30" fill="#F97316" />
            <Circle cx="27" cy="22" r="2" fill="#FFFFFF" />
            <Circle cx="37" cy="22" r="2" fill="#FFFFFF" />
          </G>
        );
      case 'c29:swan':
        return (
          <G>
            <Path d="M22 42 C18 22 28 12 20 14" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <Ellipse cx="36" cy="43" rx="15" ry="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
            <Polygon points="19,12 12,15 19,17" fill="#F97316" />
            <Path d="M12 52 Q32 48 52 52" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c29:lion':
        return (
          <G>
            <Circle cx="32" cy="32" r="19" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Circle cx="32" cy="32" r="12" fill="#FDE047" stroke="#92400E" strokeWidth="1.6" />
            <Circle cx="28" cy="29" r="2" fill="#0F172A" />
            <Circle cx="36" cy="29" r="2" fill="#0F172A" />
            <Polygon points="30,33 34,33 32,36" fill="#78350F" />
          </G>
        );
      case 'c29:tiger':
        return (
          <G>
            <Circle cx="20" cy="20" r="5" fill="#F97316" />
            <Circle cx="44" cy="20" r="5" fill="#F97316" />
            <Circle cx="32" cy="34" r="15" fill="#FB923C" stroke="#9A3412" strokeWidth="2" />
            <Line x1="20" y1="30" x2="25" y2="30" stroke="#0F172A" strokeWidth="2.5" />
            <Line x1="39" y1="30" x2="44" y2="30" stroke="#0F172A" strokeWidth="2.5" />
            <Line x1="32" y1="19" x2="32" y2="25" stroke="#0F172A" strokeWidth="2.5" />
            <Polygon points="30,36 34,36 32,39" fill="#0F172A" />
          </G>
        );
      case 'c29:bear':
        return (
          <G>
            <Circle cx="19" cy="21" r="6" fill="#78350F" />
            <Circle cx="45" cy="21" r="6" fill="#78350F" />
            <Circle cx="32" cy="34" r="16" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Ellipse cx="32" cy="38" rx="6" ry="5" fill="#FDE68A" />
            <Circle cx="26" cy="30" r="2" fill="#0F172A" />
            <Circle cx="38" cy="30" r="2" fill="#0F172A" />
            <Circle cx="32" cy="37" r="2.2" fill="#0F172A" />
          </G>
        );
      case 'c29:wolf':
        return (
          <G>
            <Polygon points="18,28 21,12 29,22" fill="#64748B" stroke="#1E293B" strokeWidth="1.8" />
            <Polygon points="46,28 43,12 35,22" fill="#64748B" stroke="#1E293B" strokeWidth="1.8" />
            <Polygon points="18,28 46,28 38,47 32,51 26,47" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
            <Circle cx="27" cy="32" r="2" fill="#FDE047" />
            <Circle cx="37" cy="32" r="2" fill="#FDE047" />
            <Circle cx="32" cy="43" r="2.5" fill="#0F172A" />
          </G>
        );
      case 'c29:fox':
        return (
          <G>
            <Polygon points="16,24 20,12 29,22" fill="#EA580C" />
            <Polygon points="48,24 44,12 35,22" fill="#EA580C" />
            <Polygon points="16,24 48,24 32,48" fill="#F97316" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="25,37 39,37 32,48" fill="#FFFFFF" />
            <Circle cx="32" cy="47" r="2.5" fill="#0F172A" />
          </G>
        );
      case 'c29:deer':
        return (
          <G>
            <Path d="M24 22 L17 10 M21 16 L14 16 M40 22 L47 10 M43 16 L50 16" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
            <Polygon points="22,22 42,22 36,46 28,46" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="27" cy="30" r="2" fill="#0F172A" />
            <Circle cx="37" cy="30" r="2" fill="#0F172A" />
            <Circle cx="32" cy="42" r="2.5" fill="#0F172A" />
          </G>
        );
      case 'c29:elephant':
        return (
          <G>
            <Ellipse cx="16" cy="30" rx="7" ry="12" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <Ellipse cx="48" cy="30" rx="7" ry="12" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <Circle cx="32" cy="29" r="14" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
            <Path d="M32 34 V47 C32 52 39 52 39 48" fill="none" stroke="#94A3B8" strokeWidth="5.5" strokeLinecap="round" />
            <Circle cx="27" cy="26" r="2" fill="#0F172A" />
            <Circle cx="37" cy="26" r="2" fill="#0F172A" />
          </G>
        );
      case 'c29:giraffe':
        return (
          <G>
            <Polygon points="27,52 29,21 37,21 39,52" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
            <Ellipse cx="34" cy="18" rx="9" ry="6" fill="#FACC15" stroke="#A16207" strokeWidth="1.8" />
            <Circle cx="32" cy="31" r="2.5" fill="#B45309" />
            <Circle cx="35" cy="41" r="2.5" fill="#B45309" />
            <Line x1="31" y1="12" x2="31" y2="8" stroke="#92400E" strokeWidth="2" />
            <Line x1="36" y1="12" x2="36" y2="8" stroke="#92400E" strokeWidth="2" />
          </G>
        );
      case 'c29:zebra':
        return (
          <G>
            <Rect x="18" y="20" width="28" height="28" rx="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Line x1="20" y1="26" x2="44" y2="26" stroke="#0F172A" strokeWidth="3.5" />
            <Line x1="20" y1="34" x2="44" y2="34" stroke="#0F172A" strokeWidth="3.5" />
            <Line x1="20" y1="42" x2="44" y2="42" stroke="#0F172A" strokeWidth="3.5" />
          </G>
        );
      case 'c29:monkey':
        return (
          <G>
            <Circle cx="16" cy="30" r="6" fill="#B45309" />
            <Circle cx="48" cy="30" r="6" fill="#B45309" />
            <Circle cx="32" cy="32" r="14" fill="#92400E" stroke="#451A03" strokeWidth="2" />
            <Ellipse cx="32" cy="37" rx="9" ry="7" fill="#FDE68A" />
            <Circle cx="28" cy="29" r="2" fill="#0F172A" />
            <Circle cx="36" cy="29" r="2" fill="#0F172A" />
          </G>
        );
      case 'c29:kangaroo':
        return (
          <G>
            <Path d="M22 46 Q14 52 10 46" fill="none" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
            <Ellipse cx="33" cy="38" rx="11" ry="13" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Circle cx="36" cy="20" r="6" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
            <Path d="M29 40 C29 47 38 47 38 40 Z" fill="#FDE68A" />
          </G>
        );
      case 'c29:panda':
        return (
          <G>
            <Circle cx="19" cy="20" r="6" fill="#0F172A" />
            <Circle cx="45" cy="20" r="6" fill="#0F172A" />
            <Circle cx="32" cy="34" r="16" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Ellipse cx="25" cy="32" rx="4" ry="5" fill="#0F172A" />
            <Ellipse cx="39" cy="32" rx="4" ry="5" fill="#0F172A" />
            <Circle cx="25" cy="31" r="1.5" fill="#FFFFFF" />
            <Circle cx="39" cy="31" r="1.5" fill="#FFFFFF" />
            <Ellipse cx="32" cy="40" rx="3" ry="2" fill="#0F172A" />
          </G>
        );
      case 'c29:camel':
        return (
          <G>
            <Path d="M16 44 V32 C16 20 26 20 28 29 C30 20 40 20 42 32 V44 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Path d="M42 34 L49 21 H54" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
            <Line x1="20" y1="44" x2="20" y2="54" stroke="#92400E" strokeWidth="3" />
            <Line x1="38" y1="44" x2="38" y2="54" stroke="#92400E" strokeWidth="3" />
          </G>
        );
      case 'c29:frog':
        return (
          <G>
            <Circle cx="23" cy="22" r="5" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
            <Circle cx="41" cy="22" r="5" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
            <Circle cx="23" cy="22" r="2" fill="#0F172A" />
            <Circle cx="41" cy="22" r="2" fill="#0F172A" />
            <Ellipse cx="32" cy="36" rx="16" ry="12" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
            <Path d="M23 39 Q32 45 41 39" fill="none" stroke="#14532D" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c29:turtle':
        return (
          <G>
            <Path d="M16 40 C16 21 46 21 46 40 Z" fill="#15803D" stroke="#14532D" strokeWidth="2" />
            <Circle cx="50" cy="35" r="5" fill="#4ADE80" stroke="#15803D" strokeWidth="1.8" />
            <Line x1="22" y1="40" x2="22" y2="49" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
            <Line x1="40" y1="40" x2="40" y2="49" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c29:snake':
        return (
          <G>
            <Path d="M14 44 C14 33 44 37 44 26 C44 17 22 19 22 14" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" />
            <Circle cx="20" cy="14" r="4" fill="#15803D" />
            <Line x1="16" y1="14" x2="11" y2="14" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c29:butterfly':
        return (
          <G>
            <Circle cx="20" cy="24" r="9" fill="#F472B6" stroke="#9D174D" strokeWidth="1.8" />
            <Circle cx="44" cy="24" r="9" fill="#F472B6" stroke="#9D174D" strokeWidth="1.8" />
            <Circle cx="22" cy="40" r="7" fill="#A855F7" stroke="#581C87" strokeWidth="1.8" />
            <Circle cx="42" cy="40" r="7" fill="#A855F7" stroke="#581C87" strokeWidth="1.8" />
            <Rect x="30" y="18" width="4" height="28" rx="2" fill="#1E293B" />
          </G>
        );
      case 'c29:bee':
        return (
          <G>
            <Ellipse cx="26" cy="21" rx="7" ry="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <Ellipse cx="38" cy="21" rx="7" ry="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
            <Ellipse cx="32" cy="36" rx="14" ry="10" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
            <Line x1="27" y1="27" x2="27" y2="45" stroke="#0F172A" strokeWidth="3.5" />
            <Line x1="36" y1="27" x2="36" y2="45" stroke="#0F172A" strokeWidth="3.5" />
          </G>
        );
      case 'c29:ant':
        return (
          <G>
            <Circle cx="20" cy="32" r="5" fill="#991B1B" />
            <Circle cx="32" cy="32" r="6" fill="#DC2626" />
            <Ellipse cx="45" cy="32" rx="7" ry="6" fill="#991B1B" />
            <Line x1="29" y1="37" x2="24" y2="48" stroke="#450A0A" strokeWidth="2" />
            <Line x1="35" y1="37" x2="40" y2="48" stroke="#450A0A" strokeWidth="2" />
          </G>
        );
      case 'c29:spider':
        return (
          <G>
            <Circle cx="32" cy="34" r="9" fill="#1E293B" />
            <Circle cx="32" cy="23" r="5" fill="#0F172A" />
            <Polyline points="12,24 22,29 24,33" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <Polyline points="52,24 42,29 40,33" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <Polyline points="12,44 22,38 24,35" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <Polyline points="52,44 42,38 40,35" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c29:whale':
        return (
          <G>
            <Path d="M12 38 C12 22 42 22 44 38 L52 30 V43 L44 39 C40 48 12 48 12 38 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2" strokeLinejoin="round" />
            <Path d="M25 24 Q22 14 17 17" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M27 24 Q30 14 35 17" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            <Circle cx="20" cy="36" r="2" fill="#FFFFFF" />
          </G>
        );
      case 'c29:dolphin':
        return (
          <G>
            <Path d="M14 42 C18 22 40 16 49 34 L54 41 L44 42 C41 33 25 32 19 46 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="41" cy="31" r="1.8" fill="#0F172A" />
          </G>
        );
      case 'c29:shark':
        return (
          <G>
            <Polygon points="26,28 33,14 37,28" fill="#475569" stroke="#1E293B" strokeWidth="1.8" />
            <Ellipse cx="30" cy="36" rx="18" ry="9" fill="#64748B" stroke="#1E293B" strokeWidth="2" />
            <Polygon points="47,36 55,28 53,36 55,44" fill="#475569" />
            <Circle cx="18" cy="34" r="1.8" fill="#0F172A" />
          </G>
        );
      case 'c29:octopus':
        return (
          <G>
            <Circle cx="32" cy="24" r="12" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
            <Path d="M22 33 Q14 42 18 50" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
            <Path d="M29 35 Q26 44 28 52" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
            <Path d="M35 35 Q38 44 36 52" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
            <Path d="M42 33 Q50 42 46 50" fill="none" stroke="#EC4899" strokeWidth="4" strokeLinecap="round" />
            <Circle cx="28" cy="24" r="2" fill="#FFFFFF" />
            <Circle cx="36" cy="24" r="2" fill="#FFFFFF" />
          </G>
        );
      case 'c29:jellyfish':
        return (
          <G>
            <Path d="M16 32 C16 14 48 14 48 32 Z" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2" />
            <Path d="M22 32 Q20 44 23 52" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M32 32 Q34 44 31 53" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M42 32 Q44 44 41 52" fill="none" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c29:starfish':
        return (
          <G>
            <Polygon points="32,12 37,25 51,26 40,35 44,49 32,41 20,49 24,35 13,26 27,25" fill="#F97316" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="32" cy="32" r="2.2" fill="#FEF3C7" />
          </G>
        );
      case 'c29:seahorse':
        return (
          <G>
            <Path d="M30 14 C38 14 40 24 34 30 C28 36 42 42 33 50 C27 54 23 47 28 45" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
            <Line x1="36" y1="18" x2="43" y2="19" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <Circle cx="33" cy="17" r="1.5" fill="#0F172A" />
          </G>
        );
      case 'c29:seal':
        return (
          <G>
            <Path d="M18 44 C18 27 31 19 37 22 C42 25 39 36 47 41 L51 46 H16 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" strokeLinejoin="round" />
            <Circle cx="36" cy="25" r="2" fill="#0F172A" />
          </G>
        );
      case 'c29:coral':
        return (
          <G>
            <Path d="M32 52 V22 M32 36 L20 24 M32 31 L44 19 M25 29 V17" fill="none" stroke="#F43F5E" strokeWidth="5.5" strokeLinecap="round" />
          </G>
        );
      case 'c29:ocean':
        return (
          <G>
            <Rect x="10" y="18" width="44" height="30" rx="6" fill="#0284C7" />
            <Path d="M12 29 Q20 23 28 29 T44 29 T52 29" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
            <Path d="M12 39 Q20 33 28 39 T44 39 T52 39" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
          </G>
        );

      // ============================================================
      // CAT 30: WEATHER, GARDEN & ACTIONS (50)
      // ============================================================
      case 'c30:sun':
        return (
          <G>
            <Circle cx="32" cy="32" r="12" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
            <Line x1="32" y1="10" x2="32" y2="16" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="48" x2="32" y2="54" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="10" y1="32" x2="16" y2="32" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="48" y1="32" x2="54" y2="32" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="17" y1="17" x2="21" y2="21" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="43" y1="43" x2="47" y2="47" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:moon':
        return (
          <G>
            <Path d="M38 14 A18 18 0 1 0 49 41 A14 14 0 0 1 38 14 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'c30:star':
        return (
          <G>
            <Polygon points="32,10 38,24 53,26 42,36 45,51 32,44 19,51 22,36 11,26 26,24" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'c30:sky':
        return (
          <G>
            <Rect x="10" y="14" width="44" height="36" rx="8" fill="#38BDF8" />
            <Circle cx="42" cy="24" r="6" fill="#FDE047" />
            <Path d="M16 40 H36 A5 5 0 0 0 36 30 A7 7 0 0 0 23 29 A5 5 0 0 0 16 40 Z" fill="#FFFFFF" />
          </G>
        );
      case 'c30:cloud':
        return (
          <G>
            <Path d="M18 42 H47 A9 9 0 0 0 46 25 A12 12 0 0 0 23 23 A8 8 0 0 0 18 42 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
          </G>
        );
      case 'c30:rain':
        return (
          <G>
            <Path d="M18 35 H46 A8 8 0 0 0 45 20 A11 11 0 0 0 23 19 A7 7 0 0 0 18 35 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
            <Line x1="23" y1="41" x2="20" y2="51" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="41" x2="29" y2="51" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
            <Line x1="41" y1="41" x2="38" y2="51" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:snow':
        return (
          <G>
            <Line x1="32" y1="12" x2="32" y2="52" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            <Line x1="15" y1="22" x2="49" y2="42" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            <Line x1="15" y1="42" x2="49" y2="22" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:wind':
        return (
          <G>
            <Path d="M12 24 H40 A6 6 0 1 0 36 14" fill="none" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M10 34 H48 A6 6 0 1 1 44 45" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="16" y1="44" x2="34" y2="44" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:storm':
        return (
          <G>
            <Path d="M17 34 H47 A8 8 0 0 0 46 20 A11 11 0 0 0 23 19 A7 7 0 0 0 17 34 Z" fill="#475569" stroke="#1E293B" strokeWidth="2" />
            <Polygon points="34,34 26,44 33,44 29,54 41,41 34,41" fill="#FACC15" />
          </G>
        );
      case 'c30:thunder':
        return (
          <G>
            <Path d="M18 33 H46 A8 8 0 0 0 45 20 A10 10 0 0 0 24 19 A7 7 0 0 0 18 33 Z" fill="#334155" />
            <Path d="M22 41 Q32 49 42 41" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            <Path d="M17 48 Q32 56 47 48" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:lightning':
        return (
          <G>
            <Polygon points="36,10 19,34 31,34 26,54 46,27 34,27" fill="#FACC15" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
          </G>
        );
      case 'c30:fog':
        return (
          <G>
            <Line x1="14" y1="22" x2="50" y2="22" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
            <Line x1="18" y1="32" x2="52" y2="32" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            <Line x1="12" y1="42" x2="46" y2="42" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c30:hail':
        return (
          <G>
            <Path d="M18 32 H46 A8 8 0 0 0 45 18 A11 11 0 0 0 23 17 A7 7 0 0 0 18 32 Z" fill="#64748B" />
            <Circle cx="23" cy="41" r="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <Circle cx="33" cy="48" r="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
            <Circle cx="42" cy="40" r="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          </G>
        );
      case 'c30:heat':
        return (
          <G>
            <Rect x="27" y="12" width="10" height="30" rx="5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
            <Circle cx="32" cy="44" r="8" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <Line x1="32" y1="18" x2="32" y2="40" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c30:freeze':
        return (
          <G>
            <Rect x="16" y="20" width="32" height="28" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
            <Polygon points="20,20 24,33 28,20 32,35 36,20 40,32 44,20" fill="#BAE6FD" />
          </G>
        );
      case 'c30:summer':
        return (
          <G>
            <Circle cx="32" cy="24" r="10" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
            <Path d="M12 46 Q32 36 52 46" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M14 52 Q32 44 50 52" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:autumn':
        return (
          <G>
            <Path d="M32 13 L37 22 L47 21 L42 30 L49 35 L38 39 L39 45 H25 L26 39 L15 35 L22 30 L17 21 L27 22 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2" strokeLinejoin="round" />
            <Line x1="32" y1="45" x2="32" y2="54" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:garden':
        return (
          <G>
            <Rect x="12" y="42" width="40" height="8" rx="3" fill="#16A34A" />
            <Circle cx="24" cy="26" r="6" fill="#EC4899" />
            <Line x1="24" y1="32" x2="24" y2="42" stroke="#15803D" strokeWidth="2.5" />
            <Circle cx="40" cy="28" r="6" fill="#FACC15" />
            <Line x1="40" y1="34" x2="40" y2="42" stroke="#15803D" strokeWidth="2.5" />
          </G>
        );
      case 'c30:tree':
        return (
          <G>
            <Rect x="28" y="34" width="8" height="18" rx="2" fill="#92400E" />
            <Circle cx="32" cy="22" r="13" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            <Circle cx="24" cy="29" r="9" fill="#22C55E" />
            <Circle cx="40" cy="29" r="9" fill="#22C55E" />
          </G>
        );
      case 'c30:flower':
        return (
          <G>
            <Line x1="32" y1="31" x2="32" y2="53" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
            <Circle cx="32" cy="17" r="6" fill="#F472B6" />
            <Circle cx="42" cy="24" r="6" fill="#F472B6" />
            <Circle cx="22" cy="24" r="6" fill="#F472B6" />
            <Circle cx="26" cy="34" r="6" fill="#F472B6" />
            <Circle cx="38" cy="34" r="6" fill="#F472B6" />
            <Circle cx="32" cy="26" r="5" fill="#FACC15" />
          </G>
        );
      case 'c30:rose':
        return (
          <G>
            <Path d="M22 22 C22 14 42 14 42 22 C42 33 22 33 22 22 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Path d="M27 21 C31 18 36 22 32 25" fill="none" stroke="#FECACA" strokeWidth="1.8" strokeLinecap="round" />
            <Line x1="32" y1="32" x2="32" y2="53" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:sunflower':
        return (
          <G>
            <Line x1="32" y1="36" x2="32" y2="53" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
            <Circle cx="32" cy="25" r="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeDasharray="5 3" />
            <Circle cx="32" cy="25" r="8" fill="#78350F" />
          </G>
        );
      case 'c30:grass':
        return (
          <G>
            <Path d="M16 50 L20 28 L26 50 M27 50 L32 22 L37 50 M38 50 L44 30 L48 50" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" strokeLinejoin="round" />
          </G>
        );
      case 'c30:leaf':
        return (
          <G>
            <Path d="M16 44 C16 20 40 14 48 16 C46 38 30 48 16 44 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
            <Line x1="14" y1="48" x2="37" y2="26" stroke="#14532D" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:branch':
        return (
          <G>
            <Path d="M12 42 L48 22 M30 32 L38 14" fill="none" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
            <Circle cx="49" cy="20" r="5" fill="#4ADE80" />
            <Circle cx="38" cy="13" r="5" fill="#22C55E" />
          </G>
        );
      case 'c30:root':
        return (
          <G>
            <Line x1="10" y1="26" x2="54" y2="26" stroke="#92400E" strokeWidth="3" />
            <Path d="M32 14 V26 L22 44 M32 26 L42 44 M32 26 V49" fill="none" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:seed':
        return (
          <G>
            <Path d="M32 15 C20 27 22 49 32 49 C42 49 44 27 32 15 Z" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Line x1="32" y1="24" x2="32" y2="41" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c30:soil':
        return (
          <G>
            <Path d="M12 48 C14 32 50 32 52 48 Z" fill="#78350F" stroke="#451A03" strokeWidth="2" />
            <Line x1="32" y1="36" x2="32" y2="21" stroke="#16A34A" strokeWidth="2.5" />
            <Ellipse cx="27" cy="23" rx="5" ry="3" fill="#4ADE80" />
            <Ellipse cx="37" cy="23" rx="5" ry="3" fill="#4ADE80" />
          </G>
        );
      case 'c30:bush':
        return (
          <G>
            <Circle cx="23" cy="36" r="10" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
            <Circle cx="41" cy="36" r="10" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
            <Circle cx="32" cy="28" r="12" fill="#22C55E" stroke="#14532D" strokeWidth="1.8" />
          </G>
        );
      case 'c30:hedge':
        return (
          <G>
            <Rect x="10" y="22" width="44" height="26" rx="6" fill="#15803D" stroke="#14532D" strokeWidth="2" />
            <Line x1="16" y1="30" x2="48" y2="30" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" />
          </G>
        );
      case 'c30:lawnmower':
        return (
          <G>
            <Rect x="18" y="34" width="28" height="10" rx="3" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
            <Circle cx="21" cy="46" r="5" fill="#1E293B" />
            <Circle cx="43" cy="46" r="5" fill="#1E293B" />
            <Polyline points="18,36 10,16 18,16" fill="none" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:shovel':
        return (
          <G>
            <Line x1="32" y1="12" x2="32" y2="36" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="25" y1="12" x2="39" y2="12" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M23 36 H41 L32 54 Z" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          </G>
        );
      case 'c30:plant':
        return (
          <G>
            <Polygon points="21,36 43,36 39,52 25,52" fill="#D97706" stroke="#78350F" strokeWidth="2" />
            <Line x1="32" y1="36" x2="32" y2="18" stroke="#15803D" strokeWidth="2.8" />
            <Ellipse cx="24" cy="23" rx="6" ry="3.5" fill="#22C55E" />
            <Ellipse cx="40" cy="21" rx="6" ry="3.5" fill="#22C55E" />
          </G>
        );
      case 'c30:walk':
        return (
          <G>
            <Circle cx="32" cy="14" r="5" fill="#D97706" />
            <Line x1="32" y1="20" x2="32" y2="36" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="23,28 32,22 41,28" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="36" x2="23" y2="51" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="32" y1="36" x2="41" y2="51" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:run':
        return (
          <G>
            <Circle cx="38" cy="15" r="5" fill="#D97706" />
            <Line x1="36" y1="21" x2="30" y2="35" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="22,30 34,24 46,27" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <Polyline points="30,35 42,42 36,51" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="30,35 20,45 14,43" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:jump':
        return (
          <G>
            <Circle cx="32" cy="14" r="5" fill="#D97706" />
            <Polyline points="20,19 32,25 44,19" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <Line x1="32" y1="20" x2="32" y2="34" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="22,42 32,34 42,42" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="18" y1="52" x2="46" y2="52" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:climb':
        return (
          <G>
            <Line x1="22" y1="12" x2="22" y2="52" stroke="#78350F" strokeWidth="3" />
            <Line x1="42" y1="12" x2="42" y2="52" stroke="#78350F" strokeWidth="3" />
            <Line x1="22" y1="22" x2="42" y2="22" stroke="#B45309" strokeWidth="2.5" />
            <Line x1="22" y1="34" x2="42" y2="34" stroke="#B45309" strokeWidth="2.5" />
            <Line x1="22" y1="46" x2="42" y2="46" stroke="#B45309" strokeWidth="2.5" />
            <Circle cx="32" cy="14" r="4.5" fill="#F59E0B" />
          </G>
        );
      case 'c30:swim':
        return (
          <G>
            <Circle cx="41" cy="24" r="5" fill="#D97706" />
            <Path d="M16 32 L34 29 L24 21" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M10 42 Q21 36 32 42 T54 42" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            <Path d="M10 50 Q21 44 32 50 T54 50" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          </G>
        );
      case 'c30:fly':
        return (
          <G>
            <Path d="M14 27 Q32 10 50 27 L32 35 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" strokeLinejoin="round" />
            <Polygon points="28,34 36,34 32,49" fill="#0284C7" />
          </G>
        );
      case 'c30:sit':
        return (
          <G>
            <Circle cx="26" cy="17" r="5" fill="#D97706" />
            <Polyline points="26,23 26,38 40,38 40,51" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <Line x1="20" y1="41" x2="40" y2="41" stroke="#92400E" strokeWidth="3" />
          </G>
        );
      case 'c30:stand':
        return (
          <G>
            <Circle cx="32" cy="14" r="5" fill="#D97706" />
            <Line x1="32" y1="20" x2="32" y2="37" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="28" y1="37" x2="28" y2="52" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="36" y1="37" x2="36" y2="52" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:push':
        return (
          <G>
            <Rect x="34" y="22" width="18" height="24" rx="3" fill="#B45309" stroke="#78350F" strokeWidth="2" />
            <Line x1="12" y1="34" x2="28" y2="34" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="23,28 29,34 23,40" fill="none" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:pull':
        return (
          <G>
            <Rect x="34" y="22" width="18" height="24" rx="3" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
            <Line x1="31" y1="34" x2="14" y2="34" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <Polyline points="20,28 13,34 20,40" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:carry':
        return (
          <G>
            <Rect x="21" y="21" width="22" height="18" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Path d="M16 40 H48" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <Line x1="26" y1="40" x2="26" y2="52" stroke="#1E293B" strokeWidth="3" />
            <Line x1="38" y1="40" x2="38" y2="52" stroke="#1E293B" strokeWidth="3" />
          </G>
        );
      case 'c30:throw':
        return (
          <G>
            <Circle cx="46" cy="18" r="6" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
            <Path d="M16 44 Q26 24 38 22" fill="none" stroke="#0284C7" strokeWidth="3" strokeDasharray="4 3" strokeLinecap="round" />
            <Circle cx="16" cy="46" r="4" fill="#F59E0B" />
          </G>
        );
      case 'c30:catch':
        return (
          <G>
            <Circle cx="32" cy="21" r="7" fill="#F59E0B" stroke="#92400E" strokeWidth="1.8" />
            <Path d="M16 32 C16 46 28 49 32 45 C36 49 48 46 48 32" fill="none" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          </G>
        );
      case 'c30:kick':
        return (
          <G>
            <Circle cx="44" cy="42" r="7" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <Circle cx="44" cy="42" r="2.5" fill="#1E293B" />
            <Polyline points="18,22 25,44 35,44" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        );
      case 'c30:think':
        return (
          <G>
            <Circle cx="22" cy="46" r="3" fill="#CBD5E1" />
            <Circle cx="28" cy="39" r="4" fill="#CBD5E1" />
            <Path d="M24 32 H44 A7 7 0 0 0 43 18 A10 10 0 0 0 24 18 A6 6 0 0 0 24 32 Z" fill="#FDE047" stroke="#A16207" strokeWidth="2" />
          </G>
        );
      case 'c30:grow':
        return (
          <G>
            <Rect x="16" y="44" width="32" height="6" rx="2" fill="#92400E" />
            <Line x1="32" y1="44" x2="32" y2="18" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
            <Ellipse cx="24" cy="31" rx="6" ry="3.5" fill="#4ADE80" />
            <Ellipse cx="40" cy="24" rx="6" ry="3.5" fill="#22C55E" />
            <Polyline points="26,21 32,14 38,21" fill="none" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
          </G>
        );
      case 'c30:play':
        return (
          <G>
            <Circle cx="32" cy="32" r="20" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <Polygon points="26,22 44,32 26,42" fill="#FFFFFF" />
          </G>
        );
      default:
        return null;
    }
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <WaveTileBg svgKey={svgKey} />
      {renderIcon()}
    </Svg>
  );
});
