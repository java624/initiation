import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius, typography, shadows }) => ({
  container: {
    gap: spacing.sm,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 50,
    gap: spacing.sm,
    ...shadows.sm,
  },
  searchBoxFocused: {
    borderColor: colors.accent,
  },
  input: {
    flex: 1,
    ...typography.body,
    fontSize: 14,
    fontFamily: fontFamilies.medium,
    color: colors.textPrimary,
    height: '100%',
    paddingVertical: 0,
  },
  clearBtn: {
    padding: spacing.xs,
  },
  searchBtn: {
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBtnText: {
    ...typography.caption,
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.onAccent,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
  },
  chipLabel: {
    ...typography.caption,
    fontSize: 11,
    fontFamily: fontFamilies.medium,
    color: colors.textTertiary,
    marginRight: 2,
  },
  chip: {
    backgroundColor: colors.surface,
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipText: {
    ...typography.caption,
    fontSize: 11,
    fontFamily: fontFamilies.semibold,
    color: colors.textSecondary,
  },
}));
