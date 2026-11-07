import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography, shadows }) => ({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  card: {
    flex: 1,
    minWidth: 145,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
    ...shadows.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconBoxPurple: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxGreen: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.successSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxAmber: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.warningSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxSlate: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.caption,
    fontFamily: fontFamilies.medium,
    color: colors.textSecondary,
    flex: 1,
  },
  value: {
    ...typography.h1,
    fontSize: 28,
    fontFamily: fontFamilies.extrabold,
    color: colors.textPrimary,
  },
}));
