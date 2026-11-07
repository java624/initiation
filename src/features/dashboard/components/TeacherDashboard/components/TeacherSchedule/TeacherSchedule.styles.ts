import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography, shadows }) => ({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.sm,
  },
  header: {
    gap: spacing.xxs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  // Панель навігації
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  navGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  navArrowBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayBtn: {
    height: 32,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayBtnText: {
    ...typography.small,
    fontSize: 11,
    fontFamily: fontFamilies.semibold,
    color: colors.textSecondary,
  },
  periodLabel: {
    ...typography.bodyMedium,
    fontFamily: fontFamilies.bold,
    color: colors.textPrimary,
  },
  toggleGroup: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.sm,
    padding: 2,
  },
  toggleBtn: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.xs,
  },
  toggleBtnActive: {
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  toggleBtnText: {
    ...typography.small,
    fontSize: 11,
    fontFamily: fontFamilies.medium,
    color: colors.textSecondary,
  },
  toggleBtnTextActive: {
    color: colors.accent,
    fontFamily: fontFamilies.bold,
  },

  // Рядок днів тижня
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
  },
  dayCol: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: 2,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    gap: 2,
  },
  dayColSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSubtle,
  },
  dayName: {
    ...typography.small,
    fontSize: 11,
    color: colors.textSecondary,
  },
  dayNameSelected: {
    color: colors.accent,
    fontFamily: fontFamilies.bold,
  },
  dayDate: {
    ...typography.small,
    fontSize: 11,
    fontFamily: fontFamilies.medium,
    color: colors.textPrimary,
  },
  dayDateSelected: {
    color: colors.accent,
    fontFamily: fontFamilies.bold,
  },
  dayLessonDot: {
    width: 4,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    marginTop: 2,
  },

  // Список занять
  lessonsList: {
    gap: spacing.sm,
    paddingTop: spacing.xs,
  },
  lessonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },
  lessonInfo: {
    flex: 1,
    gap: 2,
  },
  lessonTitle: {
    ...typography.bodyMedium,
    fontFamily: fontFamilies.bold,
    color: colors.textPrimary,
  },
  lessonStudent: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  lessonTimeBadge: {
    alignItems: 'flex-end',
    gap: 4,
  },
  lessonTime: {
    ...typography.small,
    fontFamily: fontFamilies.semibold,
    color: colors.textPrimary,
  },
  lessonStatusPill: {
    backgroundColor: colors.accentSubtle,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radius.xs,
  },
  lessonStatusText: {
    ...typography.small,
    fontSize: 10,
    fontFamily: fontFamilies.bold,
    color: colors.accent,
  },

  // Порожній стан
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.xs,
  },
  emptyTitle: {
    ...typography.bodyMedium,
    fontFamily: fontFamilies.semibold,
    color: colors.textPrimary,
  },
  emptyDesc: {
    ...typography.caption,
    color: colors.textSecondary,
  },
}));
