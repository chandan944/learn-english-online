import { StyleSheet } from 'react-native';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';

export const ui = StyleSheet.create({
  card: {
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.lg,
    padding: 15,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  btnPrimary: {
    minHeight: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.emeraldBtn,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.emeraldBtnEdge,
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  btnPrimaryText: {
    fontFamily: FONTS.sansBold,
    color: COLORS.inkInverse,
    fontSize: 14.5,
    lineHeight: 20,
    flexShrink: 1,
    textAlign: 'center',
  },
  btnSecondary: {
    minHeight: 46,
    maxWidth: '100%',
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  btnSecondaryText: {
    fontFamily: FONTS.sansBold,
    color: COLORS.inkHeading,
    fontSize: 14,
    lineHeight: 20,
    flexShrink: 1,
    textAlign: 'center',
  },
  btnSmall: {
    minHeight: 34,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
  },
  kicker: {
    fontFamily: FONTS.sansExtra,
    fontSize: 10.5,
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    color: COLORS.foundations,
  },
  screenTitle: {
    fontFamily: FONTS.display,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.5,
    color: COLORS.inkHeading,
  },
  screenSub: {
    fontFamily: FONTS.sansMed,
    fontSize: 13.5,
    lineHeight: 20,
    color: COLORS.inkSecondary,
  },
  chip: {
    minHeight: 32,
    maxWidth: '100%',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    backgroundColor: COLORS.elevated,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  chipActive: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  chipText: {
    flexShrink: 1,
    fontFamily: FONTS.sansSemi,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.inkSecondary,
  },
  chipTextActive: {
    fontFamily: FONTS.sansBold,
    color: COLORS.inkInverse,
  },
  feedbackOk: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  feedbackWarn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.questionsSoft,
    borderWidth: 1,
    borderColor: COLORS.questionsBorder,
  },
  feedbackTextOk: {
    flex: 1,
    fontFamily: FONTS.sansSemi,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.foundations,
  },
  feedbackTextWarn: {
    flex: 1,
    fontFamily: FONTS.sansSemi,
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.questions,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  badgeText: {
    fontFamily: FONTS.mono,
    fontSize: 10.5,
    color: COLORS.inkSecondary,
  },
  input: {
    minHeight: 44,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    color: COLORS.ink,
    fontFamily: FONTS.sans,
    fontSize: 14,
  },
});

/** Compute an exact integer tile width for multi-column grids inside a container. */
export const calcGridTileWidth = (
  containerWidth: number,
  columns: number,
  gap: number
): number => Math.floor((Math.max(200, containerWidth) - gap * Math.max(0, columns - 1)) / columns);

export const resolveChapterColor = (chapterId: string) => {
  switch (chapterId) {
    case 'routines':
    case 'g_past':
      return { fg: COLORS.routines, bg: COLORS.routinesSoft, bd: COLORS.routinesBorder };
    case 'questions':
    case 'g_questions':
      return { fg: COLORS.questions, bg: COLORS.questionsSoft, bd: COLORS.questionsBorder };
    case 'town':
    case 'g_future':
      return { fg: COLORS.town, bg: COLORS.townSoft, bd: COLORS.townBorder };
    case 'home':
    case 'g_nouns_det':
      return { fg: COLORS.home, bg: COLORS.homeSoft, bd: COLORS.homeBorder };
    case 'hobbies':
    case 'g_adj_adv':
      return { fg: COLORS.hobbies, bg: COLORS.hobbiesSoft, bd: COLORS.hobbiesBorder };
    case 'abilities':
    case 'g_verbs_modals':
      return { fg: COLORS.abilities, bg: COLORS.abilitiesSoft, bd: COLORS.abilitiesBorder };
    case 'g_passive':
      return { fg: '#0F766E', bg: '#CCFBF1', bd: '#99F6E4' };
    case 'g_conditionals':
      return { fg: '#B45309', bg: '#FEF3C7', bd: '#FDE68A' };
    case 'g_reported':
      return { fg: '#7C3AED', bg: '#EDE9FE', bd: '#DDD6FE' };
    case 'g_pronouns_rel':
      return { fg: '#BE185D', bg: '#FCE7F3', bd: '#FBCFE8' };
    case 'g_prep_discourse':
      return { fg: '#1D4ED8', bg: '#DBEAFE', bd: '#BFDBFE' };
    case 'g_present':
    default:
      return { fg: COLORS.foundations, bg: COLORS.foundationsSoft, bd: COLORS.foundationsBorder };
  }
};
