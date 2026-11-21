import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography, shadows }) => ({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.md + 2,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
    gap: spacing.sm + 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextCol: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...typography.body,
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.textPrimary,
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
    backgroundColor: colors.successSubtle,
    gap: 4,
  },
  badgePillInactive: {
    backgroundColor: colors.surfaceSecondary,
  },
  badgeText: {
    ...typography.caption,
    fontSize: 11,
    fontFamily: fontFamilies.semibold,
    color: colors.success,
  },
  badgeTextInactive: {
    color: colors.textTertiary,
  },
  description: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm + 2,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  botInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: radius.full,
    backgroundColor: colors.success,
  },
  dotInactive: {
    backgroundColor: colors.textTertiary,
  },
  botText: {
    ...typography.caption,
    fontSize: 12,
    fontFamily: fontFamilies.semibold,
    color: colors.textPrimary,
  },
  unlinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.dangerSubtle,
  },
  unlinkText: {
    ...typography.caption,
    fontSize: 11,
    fontFamily: fontFamilies.bold,
    color: colors.danger,
  },
}));
