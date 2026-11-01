import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography }) => ({
  root: {
    gap: spacing.md,
  },
  label: {
    ...typography.bodyMedium,
    fontFamily: fontFamilies.semibold,
    color: colors.textPrimary,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  dot: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    borderWidth: 3,
    borderColor: colors.transparent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotSelected: {
    borderColor: colors.textPrimary,
  },
  dotPurple: { backgroundColor: colors.accent },
  dotGreen: { backgroundColor: colors.success },
  dotAmber: { backgroundColor: colors.warning },
  dotRose: { backgroundColor: colors.danger },
  dotSlate: { backgroundColor: colors.textSecondary },
  iconOption: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconOptionSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSubtle,
  },
}));
