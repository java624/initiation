import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography, shadows }) => ({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  progressText: {
    ...typography.bodyMedium,
    fontFamily: fontFamilies.semibold,
    color: colors.textSecondary,
  },
  placeholder: {
    width: 44,
  },
  progressBarContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  progressBarTrack: {
    height: 4,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSecondary,
  },
  progressBarFill: {
    height: 4,
    borderRadius: radius.sm,
    backgroundColor: colors.accent,
  },
  cardContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  card: {
    width: '100%' as const,
    minHeight: 320,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    ...shadows.md,
  },
  cardLabel: {
    ...typography.caption,
    fontFamily: fontFamilies.semibold,
    color: colors.accent,
    textTransform: 'uppercase' as const,
    letterSpacing: 1.5,
    marginBottom: spacing.md,
  },
  cardText: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center' as const,
  },
  cardExample: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center' as const,
    marginTop: spacing.md,
    fontStyle: 'italic' as const,
  },
  tapHint: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.lg,
  },
  ratingContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row' as const,
    gap: spacing.sm,
  },
  ratingButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: radius.lg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: spacing.sm,
  },
  ratingAgain: {
    backgroundColor: colors.dangerSubtle,
    borderWidth: 1.5,
    borderColor: colors.danger,
  },
  ratingHard: {
    backgroundColor: colors.warningSubtle,
    borderWidth: 1.5,
    borderColor: colors.warning,
  },
  ratingGood: {
    backgroundColor: colors.successSubtle,
    borderWidth: 1.5,
    borderColor: colors.success,
  },
  ratingEasy: {
    backgroundColor: colors.accentSubtle,
    borderWidth: 1.5,
    borderColor: colors.accent,
  },
  ratingLabel: {
    ...typography.bodyMedium,
    fontFamily: fontFamilies.bold,
  },
  ratingAgainText: {
    color: colors.danger,
  },
  ratingHardText: {
    color: colors.warning,
  },
  ratingGoodText: {
    color: colors.success,
  },
  ratingEasyText: {
    color: colors.accent,
  },
  /* --------- Empty / done states --------- */
  emptyCard: {
    alignItems: 'center' as const,
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    ...shadows.sm,
    marginHorizontal: spacing.lg,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    textAlign: 'center' as const,
  },
  emptyDesc: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center' as const,
  },
  /* --------- Result screen --------- */
  resultContainer: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  resultTitle: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center' as const,
  },
  resultSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center' as const,
    marginTop: -spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    minWidth: '45%' as unknown as number,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center' as const,
    gap: spacing.xxs,
    ...shadows.sm,
  },
  statValue: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  resultActions: {
    gap: spacing.sm,
    marginTop: 'auto' as const,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  primaryButtonText: {
    ...typography.bodyMedium,
    fontFamily: fontFamilies.bold,
    color: colors.onAccent,
  },
  secondaryButton: {
    minHeight: 52,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.accent,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  secondaryButtonText: {
    ...typography.bodyMedium,
    fontFamily: fontFamilies.bold,
    color: colors.accent,
  },
}));
