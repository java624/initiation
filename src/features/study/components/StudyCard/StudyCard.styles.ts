import { makeStyles } from '@/theme';

export const useStyles = makeStyles(({ colors, spacing, radius }) => ({
  container: {
    flex: 1,
    gap: spacing.lg,
  },
  cardArea: {
    flex: 1,
  },
  // Обидві сторони накладені одна на одну; зворотна ховається через backfaceVisibility
  face: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    backfaceVisibility: 'hidden',
  },
}));
