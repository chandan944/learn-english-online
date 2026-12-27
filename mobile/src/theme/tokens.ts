export const COLORS = {
  canvas: '#F3F9F5',
  elevated: '#FFFFFF',
  subtle: '#E9F4ED',
  muted: '#DDF0E4',
  inkHeading: '#0B241A',
  ink: '#0F291E',
  inkBody: '#1F3A2F',
  inkSecondary: '#415E50',
  inkTertiary: '#5E7C6D',
  inkMuted: '#88A395',
  inkInverse: '#FFFFFF',
  borderSubtle: '#DAEBE0',
  borderDefault: '#C1DEC9',
  borderStrong: '#94C3A8',
  // Primary Botanical Accent
  foundations: '#15803D',
  foundationsSoft: '#E6F8EC',
  foundationsBorder: '#A3E4BA',
  // Brand Botanical Hero Surfaces & Accents
  forestDark: '#0D3324',
  forestCard: '#144431',
  forestBorder: '#1E5941',
  emeraldBtn: '#16A34A',
  emeraldBtnEdge: '#15803D',
  mintGlow: '#DCFCE7',
  gold: '#D97706',
  goldSoft: '#FEF3C7',
  goldBorder: '#FCD34D',
  flame: '#EA580C',
  // Chapter Accents
  routines: '#4D7C0F',
  routinesSoft: '#EFF6E3',
  routinesBorder: '#CBE0AB',
  questions: '#C2410C',
  questionsSoft: '#FCF0E9',
  questionsBorder: '#F2CAB3',
  town: '#6D28D9',
  townSoft: '#F2EDFD',
  townBorder: '#D5C4F8',
  home: '#047857',
  homeSoft: '#E7F5EF',
  homeBorder: '#B4DFC9',
  hobbies: '#0369A1',
  hobbiesSoft: '#E8F3FA',
  hobbiesBorder: '#B5D8EC',
  abilities: '#BE123C',
  abilitiesSoft: '#FCEDF0',
  abilitiesBorder: '#F0BDC9',
} as const;

export const FONTS = {
  displaySemi: 'Fraunces_600SemiBold',
  display: 'Fraunces_700Bold',
  displayExtra: 'Fraunces_800ExtraBold',
  sans: 'PlusJakartaSans_400Regular',
  sansMed: 'PlusJakartaSans_500Medium',
  sansSemi: 'PlusJakartaSans_600SemiBold',
  sansBold: 'PlusJakartaSans_700Bold',
  sansExtra: 'PlusJakartaSans_800ExtraBold',
  mono: 'JetBrainsMono_600SemiBold',
  monoBold: 'JetBrainsMono_700Bold',
} as const;

/** DK English for Everyone semantic grammar syntax color tokens */
export const SYNTAX_COLORS = {
  subj: { fg: '#0F766E', bg: '#E6F7F2', bd: '#99DFD3' },
  aux: { fg: '#1D4ED8', bg: '#E8F0FE', bd: '#B6CEFA' },
  verb: { fg: '#C2410C', bg: '#FFF1E8', bd: '#F7C6A8' },
  obj: { fg: '#6D28D9', bg: '#F1ECFE', bd: '#D1C1FA' },
  time: { fg: '#B45309', bg: '#FEF5DC', bd: '#F9DA8B' },
  mod: { fg: '#BE123C', bg: '#FDECEF', bd: '#F5B9C5' },
} as const;

/** CEFR tier color accents across Path 120 */
export const CEFR_PALETTE = {
  A1: { fg: '#047857', bg: '#DCFCE7', bd: '#86EFAC', label: 'A1 Starter' },
  A2: { fg: '#0369A1', bg: '#E0F2FE', bd: '#7DD3FC', label: 'A2 Elementary' },
  B1: { fg: '#B45309', bg: '#FEF3C7', bd: '#FCD34D', label: 'B1 Intermediate' },
  B2: { fg: '#6D28D9', bg: '#EDE9FE', bd: '#C4B5FD', label: 'B2 Upper-Int' },
  C1: { fg: '#BE123C', bg: '#FFE4E6', bd: '#FDA4AF', label: 'C1 Advanced' },
} as const;

export const RADIUS = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  pill: 999,
} as const;

export const SPACE = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
} as const;
