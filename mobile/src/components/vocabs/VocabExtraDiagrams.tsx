import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Polygon,
  Polyline,
  Rect,
  Text as SvgText,
} from 'react-native-svg';

const Cat31SportsGamesDiagram: React.FC<{ onPick: (word: string) => void }> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Court & Field */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#E0F2FE" stroke="#0369A1" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#0C4A6E" fontSize={10} fontWeight="800">
      Field and Court Sports
    </SvgText>

    {/* Soccer */}
    <Circle cx={50} cy={51} r={14} fill="#FFFFFF" stroke="#1E293B" strokeWidth={1.8} onPress={() => onPick('Soccer')} />
    <Polygon points="50,45 55,49 53,55 47,55 45,49" fill="#1E293B" onPress={() => onPick('Soccer')} />
    <Rect x={18} y={72} width={64} height={22} rx={7} fill="#0369A1" onPress={() => onPick('Soccer')} />
    <SvgText x={50} y={86} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Soccer')}>
      Soccer
    </SvgText>

    {/* Basketball */}
    <Circle cx={130} cy={51} r={14} fill="#EA580C" stroke="#7C2D12" strokeWidth={1.8} onPress={() => onPick('Basketball')} />
    <Line x1={130} y1={37} x2={130} y2={65} stroke="#431407" strokeWidth={1.5} />
    <Line x1={116} y1={51} x2={144} y2={51} stroke="#431407" strokeWidth={1.5} />
    <Rect x={96} y={72} width={68} height={22} rx={7} fill="#EA580C" onPress={() => onPick('Basketball')} />
    <SvgText x={130} y={86} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Basketball')}>
      Basketball
    </SvgText>

    {/* Tennis */}
    <Circle cx={50} cy={126} r={13} fill="#BEF264" stroke="#4D7C0F" strokeWidth={1.8} onPress={() => onPick('Tennis')} />
    <Path d="M41 116 Q49 126 41 136" fill="none" stroke="#FFFFFF" strokeWidth={2} onPress={() => onPick('Tennis')} />
    <Rect x={18} y={152} width={64} height={24} rx={7} fill="#4D7C0F" onPress={() => onPick('Tennis')} />
    <SvgText x={50} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Tennis')}>
      Tennis
    </SvgText>

    {/* Chess */}
    <Rect x={115} y={113} width={30} height={28} rx={3} fill="#FFFFFF" stroke="#1E293B" strokeWidth={1.8} onPress={() => onPick('Chess')} />
    <Rect x={115} y={113} width={15} height={14} fill="#1E293B" onPress={() => onPick('Chess')} />
    <Rect x={130} y={127} width={15} height={14} fill="#1E293B" onPress={() => onPick('Chess')} />
    <Rect x={96} y={152} width={68} height={24} rx={7} fill="#334155" onPress={() => onPick('Chess')} />
    <SvgText x={130} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Chess')}>
      Chess
    </SvgText>

    {/* Right Panel: Awards */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#FEF3C7" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Play and Win
    </SvgText>

    {/* Trophy */}
    <Path d="M214 39 H242 L239 54 A11 11 0 0 1 217 54 Z" fill="#FACC15" stroke="#B45309" strokeWidth={1.8} onPress={() => onPick('Trophy')} />
    <Rect x={225} y={61} width={6} height={6} fill="#B45309" onPress={() => onPick('Trophy')} />
    <Rect x={218} y={66} width={20} height={4} rx={1} fill="#92400E" onPress={() => onPick('Trophy')} />
    <Rect x={196} y={76} width={64} height={22} rx={7} fill="#B45309" onPress={() => onPick('Trophy')} />
    <SvgText x={228} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Trophy')}>
      Trophy
    </SvgText>

    {/* Medal */}
    <Polygon points="301,36 308,36 310,48 303,48" fill="#DC2626" onPress={() => onPick('Medal')} />
    <Polygon points="315,36 308,36 306,48 313,48" fill="#2563EB" onPress={() => onPick('Medal')} />
    <Circle cx={308} cy={57} r={11} fill="#FACC15" stroke="#B45309" strokeWidth={1.8} onPress={() => onPick('Medal')} />
    <Rect x={276} y={76} width={64} height={22} rx={7} fill="#D97706" onPress={() => onPick('Medal')} />
    <SvgText x={308} y={90} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Medal')}>
      Medal
    </SvgText>

    {/* Track Banner */}
    <Rect x={198} y={112} width={142} height={34} rx={8} fill="#FFFFFF" stroke="#D97706" strokeWidth={1.2} />
    <Circle cx={224} cy={129} r={8} fill="#EF4444" onPress={() => onPick('Soccer')} />
    <Circle cx={269} cy={129} r={8} fill="#FACC15" onPress={() => onPick('Trophy')} />
    <Circle cx={314} cy={129} r={8} fill="#0284C7" onPress={() => onPick('Medal')} />
    <Rect x={196} y={152} width={146} height={24} rx={7} fill="#0F766E" onPress={() => onPick('Soccer')} />
    <SvgText x={269} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Soccer')}>
      Tap Any Icon Above
    </SvgText>
  </Svg>
);

const Cat32MusicArtHobbiesDiagram: React.FC<{ onPick: (word: string) => void }> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Music Studio */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#4C1D95" fontSize={10} fontWeight="800">
      Music Instruments
    </SvgText>

    <Rect x={24} y={37} width={52} height={28} rx={3} fill="#FFFFFF" stroke="#1E293B" strokeWidth={1.8} onPress={() => onPick('Piano')} />
    <Rect x={34} y={37} width={6} height={16} fill="#0F172A" onPress={() => onPick('Piano')} />
    <Rect x={47} y={37} width={6} height={16} fill="#0F172A" onPress={() => onPick('Piano')} />
    <Rect x={60} y={37} width={6} height={16} fill="#0F172A" onPress={() => onPick('Piano')} />
    <Rect x={18} y={74} width={64} height={22} rx={7} fill="#6D28D9" onPress={() => onPick('Piano')} />
    <SvgText x={50} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Piano')}>
      Piano
    </SvgText>

    <Circle cx={125} cy={56} r={10} fill="#D97706" stroke="#78350F" strokeWidth={1.6} onPress={() => onPick('Guitar')} />
    <Line x1={131} y1={50} x2={144} y2={35} stroke="#78350F" strokeWidth={4} strokeLinecap="round" onPress={() => onPick('Guitar')} />
    <Rect x={96} y={74} width={68} height={22} rx={7} fill="#B45309" onPress={() => onPick('Guitar')} />
    <SvgText x={130} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Guitar')}>
      Guitar
    </SvgText>

    {/* Palette */}
    <Path d="M50 112 C38 112 32 120 32 128 C32 137 40 142 48 142 C53 142 54 134 60 134 C65 134 68 128 68 122 C68 115 59 112 50 112 Z" fill="#FDE68A" stroke="#92400E" strokeWidth={1.8} onPress={() => onPick('Palette')} />
    <Circle cx={42} cy={123} r={2.8} fill="#EF4444" onPress={() => onPick('Palette')} />
    <Circle cx={51} cy={120} r={2.8} fill="#2563EB" onPress={() => onPick('Palette')} />
    <Circle cx={59} cy={124} r={2.8} fill="#22C55E" onPress={() => onPick('Palette')} />
    <Rect x={18} y={152} width={64} height={24} rx={7} fill="#EC4899" onPress={() => onPick('Palette')} />
    <SvgText x={50} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Palette')}>
      Palette
    </SvgText>

    {/* Easel */}
    <Line x1={130} y1={110} x2={116} y2={145} stroke="#92400E" strokeWidth={2.5} strokeLinecap="round" onPress={() => onPick('Easel')} />
    <Line x1={130} y1={110} x2={144} y2={145} stroke="#92400E" strokeWidth={2.5} strokeLinecap="round" onPress={() => onPick('Easel')} />
    <Rect x={118} y={115} width={24} height={19} rx={2} fill="#FFFFFF" stroke="#B45309" strokeWidth={1.8} onPress={() => onPick('Easel')} />
    <Rect x={96} y={152} width={68} height={24} rx={7} fill="#7C3AED" onPress={() => onPick('Easel')} />
    <SvgText x={130} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Easel')}>
      Easel
    </SvgText>

    {/* Right Panel: Crafts & Skygazing */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#F5F3FF" stroke="#6D28D9" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#4C1D95" fontSize={10} fontWeight="800">
      Crafts and Hobbies
    </SvgText>

    <Polygon points="228,39 214,61 232,65" fill="#38BDF8" stroke="#0369A1" strokeWidth={1.6} onPress={() => onPick('Origami')} />
    <Polygon points="232,65 247,47 228,55" fill="#7DD3FC" stroke="#0369A1" strokeWidth={1.6} onPress={() => onPick('Origami')} />
    <Rect x={196} y={74} width={64} height={22} rx={7} fill="#0284C7" onPress={() => onPick('Origami')} />
    <SvgText x={228} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Origami')}>
      Origami
    </SvgText>

    <Polygon points="292,50 326,38 329,46 295,57" fill="#3B82F6" stroke="#1D4ED8" strokeWidth={1.6} onPress={() => onPick('Telescope')} />
    <Line x1={310} y1={52} x2={300} y2={68} stroke="#475569" strokeWidth={2.5} strokeLinecap="round" onPress={() => onPick('Telescope')} />
    <Line x1={310} y1={52} x2={320} y2={68} stroke="#475569" strokeWidth={2.5} strokeLinecap="round" onPress={() => onPick('Telescope')} />
    <Rect x={276} y={74} width={64} height={22} rx={7} fill="#1D4ED8" onPress={() => onPick('Telescope')} />
    <SvgText x={308} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Telescope')}>
      Telescope
    </SvgText>

    <Rect x={198} y={110} width={142} height={34} rx={8} fill="#FFFFFF" stroke="#8B5CF6" strokeWidth={1.2} />
    <SvgText x={269} y={131} textAnchor="middle" fill="#5B21B6" fontSize={10} fontWeight="800">
      Art, Music and Craft
    </SvgText>
    <Rect x={196} y={152} width={146} height={24} rx={7} fill="#6D28D9" onPress={() => onPick('Piano')} />
    <SvgText x={269} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Piano')}>
      Piano, Palette, Easel
    </SvgText>
  </Svg>
);

const Cat33ToolsHardwareDiagram: React.FC<{ onPick: (word: string) => void }> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Hand Tools */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#FEF3C7" stroke="#B45309" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#78350F" fontSize={10} fontWeight="800">
      Everyday Hand Tools
    </SvgText>

    {/* Hammer */}
    <Line x1={50} y1={48} x2={50} y2={68} stroke="#D97706" strokeWidth={4.5} strokeLinecap="round" onPress={() => onPick('Hammer')} />
    <Rect x={35} y={37} width={28} height={10} rx={2} fill="#64748B" stroke="#1E293B" strokeWidth={1.6} onPress={() => onPick('Hammer')} />
    <Rect x={18} y={74} width={64} height={22} rx={7} fill="#B45309" onPress={() => onPick('Hammer')} />
    <SvgText x={50} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Hammer')}>
      Hammer
    </SvgText>

    {/* Screwdriver */}
    <Rect x={126} y={53} width={8} height={15} rx={3} fill="#EF4444" stroke="#7F1D1D" strokeWidth={1.5} onPress={() => onPick('Screwdriver')} />
    <Line x1={130} y1={37} x2={130} y2={53} stroke="#64748B" strokeWidth={3} onPress={() => onPick('Screwdriver')} />
    <Rect x={96} y={74} width={68} height={22} rx={7} fill="#DC2626" onPress={() => onPick('Screwdriver')} />
    <SvgText x={130} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Screwdriver')}>
      Screwdriver
    </SvgText>

    {/* Wrench */}
    <Path d="M36 140 L54 122 A7 7 0 1 1 63 113 L59 117 L62 120 L66 116 A7 7 0 0 1 56 125 L39 143 Z" fill="#94A3B8" stroke="#334155" strokeWidth={1.6} onPress={() => onPick('Wrench')} />
    <Rect x={18} y={152} width={64} height={24} rx={7} fill="#475569" onPress={() => onPick('Wrench')} />
    <SvgText x={50} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Wrench')}>
      Wrench
    </SvgText>

    {/* Saw */}
    <Rect x={112} y={120} width={9} height={13} rx={2} fill="#D97706" onPress={() => onPick('Saw')} />
    <Polygon points="121,122 149,126 148,133 121,133" fill="#CBD5E1" stroke="#475569" strokeWidth={1.5} onPress={() => onPick('Saw')} />
    <Rect x={96} y={152} width={68} height={24} rx={7} fill="#0F766E" onPress={() => onPick('Saw')} />
    <SvgText x={130} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Saw')}>
      Saw
    </SvgText>

    {/* Right Panel: Workshop Gear */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#FFFBEB" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Workshop Storage
    </SvgText>

    {/* Ladder */}
    <Line x1={220} y1={36} x2={220} y2={68} stroke="#B45309" strokeWidth={3} strokeLinecap="round" onPress={() => onPick('Ladder')} />
    <Line x1={236} y1={36} x2={236} y2={68} stroke="#B45309" strokeWidth={3} strokeLinecap="round" onPress={() => onPick('Ladder')} />
    <Line x1={220} y1={44} x2={236} y2={44} stroke="#92400E" strokeWidth={2.4} />
    <Line x1={220} y1={56} x2={236} y2={56} stroke="#92400E" strokeWidth={2.4} />
    <Rect x={196} y={74} width={64} height={22} rx={7} fill="#B45309" onPress={() => onPick('Ladder')} />
    <SvgText x={228} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Ladder')}>
      Ladder
    </SvgText>

    {/* Toolbox */}
    <Rect x={289} y={44} width={38} height={22} rx={3} fill="#DC2626" stroke="#7F1D1D" strokeWidth={1.6} onPress={() => onPick('Toolbox')} />
    <Path d="M301 44 V38 H315 V44" fill="none" stroke="#1E293B" strokeWidth={2.5} onPress={() => onPick('Toolbox')} />
    <Rect x={305} y={52} width={6} height={5} fill="#FACC15" onPress={() => onPick('Toolbox')} />
    <Rect x={276} y={74} width={64} height={22} rx={7} fill="#DC2626" onPress={() => onPick('Toolbox')} />
    <SvgText x={308} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Toolbox')}>
      Toolbox
    </SvgText>

    <Rect x={198} y={110} width={142} height={34} rx={8} fill="#FFFFFF" stroke="#D97706" strokeWidth={1.2} />
    <SvgText x={269} y={131} textAnchor="middle" fill="#78350F" fontSize={10} fontWeight="800">
      Build, Measure and Repair
    </SvgText>
    <Rect x={196} y={152} width={146} height={24} rx={7} fill="#B45309" onPress={() => onPick('Toolbox')} />
    <SvgText x={269} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Toolbox')}>
      Tools and Hardware
    </SvgText>
  </Svg>
);

const Cat34SpaceScienceDiagram: React.FC<{ onPick: (word: string) => void }> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Space & Lab */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#E0E7FF" stroke="#4338CA" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#312E81" fontSize={10} fontWeight="800">
      Space and Science
    </SvgText>

    {/* Saturn */}
    <Circle cx={50} cy={51} r={11} fill="#FACC15" stroke="#B45309" strokeWidth={1.6} onPress={() => onPick('Saturn')} />
    <Ellipse cx={50} cy={52} rx={20} ry={5} fill="none" stroke="#D97706" strokeWidth={2.5} transform="rotate(-15 50 52)" onPress={() => onPick('Saturn')} />
    <Rect x={18} y={74} width={64} height={22} rx={7} fill="#4338CA" onPress={() => onPick('Saturn')} />
    <SvgText x={50} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Saturn')}>
      Saturn
    </SvgText>

    {/* Microscope */}
    <Rect x={118} y={63} width={24} height={5} rx={2} fill="#334155" onPress={() => onPick('Microscope')} />
    <Path d="M135 63 V46 C135 41 129 41 129 44" fill="none" stroke="#64748B" strokeWidth={3.5} strokeLinecap="round" onPress={() => onPick('Microscope')} />
    <Rect x={123} y={37} width={7} height={16} rx={2} fill="#0284C7" onPress={() => onPick('Microscope')} />
    <Rect x={96} y={74} width={68} height={22} rx={7} fill="#0284C7" onPress={() => onPick('Microscope')} />
    <SvgText x={130} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Microscope')}>
      Microscope
    </SvgText>

    {/* Magnet */}
    <Path d="M38 115 V130 A12 12 0 0 0 62 130 V115" fill="none" stroke="#EF4444" strokeWidth={6} onPress={() => onPick('Magnet')} />
    <Rect x={18} y={152} width={64} height={24} rx={7} fill="#DC2626" onPress={() => onPick('Magnet')} />
    <SvgText x={50} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Magnet')}>
      Magnet
    </SvgText>

    {/* Volcano */}
    <Polygon points="111,143 123,118 137,118 149,143" fill="#78350F" onPress={() => onPick('Volcano')} />
    <Polygon points="123,118 137,118 133,125 127,123" fill="#EF4444" onPress={() => onPick('Volcano')} />
    <Rect x={96} y={152} width={68} height={24} rx={7} fill="#9A3412" onPress={() => onPick('Volcano')} />
    <SvgText x={130} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Volcano')}>
      Volcano
    </SvgText>

    {/* Right Panel: Landforms */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#ECFDF5" stroke="#059669" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#064E3B" fontSize={10} fontWeight="800">
      Earth Landforms
    </SvgText>

    {/* Island */}
    <Rect x={208} y={58} width={40} height={9} rx={3} fill="#0EA5E9" onPress={() => onPick('Island')} />
    <Path d="M214 59 Q228 49 242 59 Z" fill="#FDE047" onPress={() => onPick('Island')} />
    <Line x1={228} y1={52} x2={230} y2={38} stroke="#92400E" strokeWidth={2.5} onPress={() => onPick('Island')} />
    <Rect x={196} y={74} width={64} height={22} rx={7} fill="#059669" onPress={() => onPick('Island')} />
    <SvgText x={228} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Island')}>
      Island
    </SvgText>

    {/* Waterfall */}
    <Rect x={290} y={37} width={15} height={29} fill="#64748B" onPress={() => onPick('Waterfall')} />
    <Path d="M300 39 H315 V63" fill="none" stroke="#38BDF8" strokeWidth={7} strokeLinejoin="round" onPress={() => onPick('Waterfall')} />
    <Rect x={276} y={74} width={64} height={22} rx={7} fill="#0284C7" onPress={() => onPick('Waterfall')} />
    <SvgText x={308} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Waterfall')}>
      Waterfall
    </SvgText>

    <Rect x={198} y={110} width={142} height={34} rx={8} fill="#FFFFFF" stroke="#059669" strokeWidth={1.2} />
    <SvgText x={269} y={131} textAnchor="middle" fill="#065F46" fontSize={10} fontWeight="800">
      Planets, Labs and Peaks
    </SvgText>
    <Rect x={196} y={152} width={146} height={24} rx={7} fill="#4338CA" onPress={() => onPick('Saturn')} />
    <SvgText x={269} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Saturn')}>
      Tap Any Planet or Landform
    </SvgText>
  </Svg>
);

const Cat35CelebrationsDiagram: React.FC<{ onPick: (word: string) => void }> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Party & Gifts */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#FCE7F3" stroke="#BE185D" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#831843" fontSize={10} fontWeight="800">
      Party and Gifts
    </SvgText>

    {/* Balloon */}
    <Ellipse cx={50} cy={49} rx={11} ry={14} fill="#EF4444" stroke="#991B1B" strokeWidth={1.6} onPress={() => onPick('Balloon')} />
    <Path d="M50 63 Q47 68 52 72" fill="none" stroke="#64748B" strokeWidth={1.6} onPress={() => onPick('Balloon')} />
    <Rect x={18} y={74} width={64} height={22} rx={7} fill="#DC2626" onPress={() => onPick('Balloon')} />
    <SvgText x={50} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Balloon')}>
      Balloon
    </SvgText>

    {/* Gift Box */}
    <Rect x={115} y={42} width={30} height={23} rx={3} fill="#EC4899" stroke="#9D174D" strokeWidth={1.6} onPress={() => onPick('Gift box')} />
    <Rect x={127} y={42} width={5} height={23} fill="#FACC15" onPress={() => onPick('Gift box')} />
    <Rect x={96} y={74} width={68} height={22} rx={7} fill="#BE185D" onPress={() => onPick('Gift box')} />
    <SvgText x={130} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Gift box')}>
      Gift box
    </SvgText>

    {/* Fireworks */}
    <Line x1={50} y1={126} x2={50} y2={112} stroke="#F59E0B" strokeWidth={2.5} onPress={() => onPick('Fireworks')} />
    <Line x1={50} y1={126} x2={63} y2={118} stroke="#EC4899" strokeWidth={2.5} onPress={() => onPick('Fireworks')} />
    <Line x1={50} y1={126} x2={37} y2={118} stroke="#3B82F6" strokeWidth={2.5} onPress={() => onPick('Fireworks')} />
    <Circle cx={50} cy={126} r={4} fill="#FACC15" onPress={() => onPick('Fireworks')} />
    <Rect x={18} y={152} width={64} height={24} rx={7} fill="#7C3AED" onPress={() => onPick('Fireworks')} />
    <SvgText x={50} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Fireworks')}>
      Fireworks
    </SvgText>

    {/* Party Hat */}
    <Polygon points="130,113 144,142 116,142" fill="#3B82F6" stroke="#1E3A8A" strokeWidth={1.6} onPress={() => onPick('Party hat')} />
    <Circle cx={130} cy={111} r={3.5} fill="#EC4899" onPress={() => onPick('Party hat')} />
    <Rect x={96} y={152} width={68} height={24} rx={7} fill="#2563EB" onPress={() => onPick('Party hat')} />
    <SvgText x={130} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Party hat')}>
      Party hat
    </SvgText>

    {/* Right Panel: Milestones */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#FFFBEB" stroke="#D97706" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#92400E" fontSize={10} fontWeight="800">
      Milestones and Honors
    </SvgText>

    {/* Bouquet */}
    <Polygon points="219,50 237,50 231,67 225,67" fill="#EC4899" onPress={() => onPick('Bouquet')} />
    <Circle cx={222} cy={44} r={5} fill="#EF4444" onPress={() => onPick('Bouquet')} />
    <Circle cx={234} cy={44} r={5} fill="#A855F7" onPress={() => onPick('Bouquet')} />
    <Circle cx={228} cy={39} r={5} fill="#FACC15" onPress={() => onPick('Bouquet')} />
    <Rect x={196} y={74} width={64} height={22} rx={7} fill="#DB2777" onPress={() => onPick('Bouquet')} />
    <SvgText x={228} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Bouquet')}>
      Bouquet
    </SvgText>

    {/* Graduation */}
    <Polygon points="308,38 326,46 308,54 290,46" fill="#1E293B" onPress={() => onPick('Graduation')} />
    <Line x1={321} y1={48} x2={321} y2={62} stroke="#FACC15" strokeWidth={2.5} onPress={() => onPick('Graduation')} />
    <Rect x={276} y={74} width={64} height={22} rx={7} fill="#1E293B" onPress={() => onPick('Graduation')} />
    <SvgText x={308} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Graduation')}>
      Graduation
    </SvgText>

    <Rect x={198} y={110} width={142} height={34} rx={8} fill="#FFFFFF" stroke="#BE185D" strokeWidth={1.2} />
    <SvgText x={269} y={131} textAnchor="middle" fill="#9D174D" fontSize={10} fontWeight="800">
      Festivals and Joy
    </SvgText>
    <Rect x={196} y={152} width={146} height={24} rx={7} fill="#BE185D" onPress={() => onPick('Balloon')} />
    <SvgText x={269} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Balloon')}>
      Tap Any Celebration
    </SvgText>
  </Svg>
);

const Cat36EverydayVerbsDiagram: React.FC<{ onPick: (word: string) => void }> = ({ onPick }) => (
  <Svg width="100%" height={198} viewBox="0 0 360 198">
    {/* Left Panel: Morning & Home Actions */}
    <Rect x={6} y={6} width={170} height={186} rx={12} fill="#D1FAE5" stroke="#047857" strokeWidth={1.5} />
    <SvgText x={91} y={22} textAnchor="middle" fill="#064E3B" fontSize={10} fontWeight="800">
      Morning and Kitchen
    </SvgText>

    {/* Wake up */}
    <Circle cx={50} cy={56} r={10} fill="#FACC15" stroke="#D97706" strokeWidth={1.6} onPress={() => onPick('Wake up')} />
    <Line x1={32} y1={56} x2={68} y2={56} stroke="#0284C7" strokeWidth={2.5} onPress={() => onPick('Wake up')} />
    <Rect x={18} y={74} width={64} height={22} rx={7} fill="#D97706" onPress={() => onPick('Wake up')} />
    <SvgText x={50} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Wake up')}>
      Wake up
    </SvgText>

    {/* Cook */}
    <Rect x={115} y={48} width={30} height={17} rx={3} fill="#64748B" onPress={() => onPick('Cook')} />
    <Path d="M124 44 Q122 39 125 36" fill="none" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
    <Path d="M136 44 Q134 39 137 36" fill="none" stroke="#94A3B8" strokeWidth={2} strokeLinecap="round" />
    <Rect x={96} y={74} width={68} height={22} rx={7} fill="#0F766E" onPress={() => onPick('Cook')} />
    <SvgText x={130} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Cook')}>
      Cook
    </SvgText>

    {/* Drive */}
    <Circle cx={50} cy={127} r={14} fill="none" stroke="#1E293B" strokeWidth={3.5} onPress={() => onPick('Drive')} />
    <Line x1={38} y1={127} x2={62} y2={127} stroke="#334155" strokeWidth={2.8} onPress={() => onPick('Drive')} />
    <Rect x={18} y={152} width={64} height={24} rx={7} fill="#1E293B" onPress={() => onPick('Drive')} />
    <SvgText x={50} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Drive')}>
      Drive
    </SvgText>

    {/* Clap */}
    <Path d="M119 140 L119 124 L127 120 L130 131 L128 140 Z" fill="#FACC15" stroke="#B45309" strokeWidth={1.5} onPress={() => onPick('Clap')} />
    <Path d="M141 140 L141 124 L133 120 L130 131 L132 140 Z" fill="#F59E0B" stroke="#B45309" strokeWidth={1.5} onPress={() => onPick('Clap')} />
    <Rect x={96} y={152} width={68} height={24} rx={7} fill="#047857" onPress={() => onPick('Clap')} />
    <SvgText x={130} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Clap')}>
      Clap
    </SvgText>

    {/* Right Panel: Expression Actions */}
    <Rect x={184} y={6} width={170} height={186} rx={12} fill="#ECFDF5" stroke="#059669" strokeWidth={1.5} />
    <SvgText x={269} y={22} textAnchor="middle" fill="#064E3B" fontSize={10} fontWeight="800">
      Daily Expression
    </SvgText>

    {/* Sing */}
    <Circle cx={228} cy={46} r={7} fill="#64748B" onPress={() => onPick('Sing')} />
    <Rect x={225.5} y={53} width={5} height={16} rx={2} fill="#1E293B" onPress={() => onPick('Sing')} />
    <Rect x={196} y={74} width={64} height={22} rx={7} fill="#7C3AED" onPress={() => onPick('Sing')} />
    <SvgText x={228} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Sing')}>
      Sing
    </SvgText>

    {/* Celebrate */}
    <Circle cx={308} cy={44} r={4.5} fill="#F59E0B" onPress={() => onPick('Celebrate')} />
    <Line x1={308} y1={49} x2={308} y2={66} stroke="#EC4899" strokeWidth={3.5} strokeLinecap="round" onPress={() => onPick('Celebrate')} />
    <Polyline points="295,41 308,52 321,41" fill="none" stroke="#EC4899" strokeWidth={3} strokeLinecap="round" onPress={() => onPick('Celebrate')} />
    <Rect x={276} y={74} width={64} height={22} rx={7} fill="#EC4899" onPress={() => onPick('Celebrate')} />
    <SvgText x={308} y={88} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Celebrate')}>
      Celebrate
    </SvgText>

    <Rect x={198} y={110} width={142} height={34} rx={8} fill="#FFFFFF" stroke="#047857" strokeWidth={1.2} />
    <SvgText x={269} y={131} textAnchor="middle" fill="#065F46" fontSize={10} fontWeight="800">
      Action Verbs in Motion
    </SvgText>
    <Rect x={196} y={152} width={146} height={24} rx={7} fill="#047857" onPress={() => onPick('Wake up')} />
    <SvgText x={269} y={167} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight="800" onPress={() => onPick('Wake up')}>
      Wake up, Cook, Celebrate
    </SvgText>
  </Svg>
);

export const ExtraVocabCategoryDiagram: React.FC<{
  catId: string;
  onPick: (word: string) => void;
}> = ({ catId, onPick }) => {
  switch (catId) {
    case 'cat31':
      return <Cat31SportsGamesDiagram onPick={onPick} />;
    case 'cat32':
      return <Cat32MusicArtHobbiesDiagram onPick={onPick} />;
    case 'cat33':
      return <Cat33ToolsHardwareDiagram onPick={onPick} />;
    case 'cat34':
      return <Cat34SpaceScienceDiagram onPick={onPick} />;
    case 'cat35':
      return <Cat35CelebrationsDiagram onPick={onPick} />;
    case 'cat36':
      return <Cat36EverydayVerbsDiagram onPick={onPick} />;
    default:
      return null;
  }
};
