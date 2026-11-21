import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography, shadows }) => ({
  container: {
    paddingHorizontal: spacing.md + 2,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl * 3,
    maxWidth: 540,
    width: '100%',
    alignSelf: 'center',
    gap: spacing.md,
  },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
  },
  errorCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.danger,
    alignItems: 'center',
    gap: spacing.sm,
    ...shadows.sm,
  },
  errorTitle: {
    ...typography.h3,
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.danger,
  },
  errorDesc: {
    ...typography.body,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
}));
