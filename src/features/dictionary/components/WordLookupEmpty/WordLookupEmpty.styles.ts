import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography, shadows }) => ({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    textAlign: 'center',
    gap: spacing.md,
    ...shadows.sm,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.h3,
    fontSize: 18,
    fontFamily: fontFamilies.bold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  desc: {
    ...typography.body,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  quickSection: {
    width: '100%',
    gap: spacing.xs + 2,
    marginTop: spacing.xs,
  },
  quickLabel: {
    ...typography.caption,
    fontSize: 11,
    fontFamily: fontFamilies.semibold,
    color: colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  wordsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
  },
  wordPill: {
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  wordText: {
    ...typography.caption,
    fontSize: 12,
    fontFamily: fontFamilies.semibold,
    color: colors.accent,
  },
}));
