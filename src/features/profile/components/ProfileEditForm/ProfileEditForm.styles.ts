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
    gap: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...typography.body,
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.textPrimary,
  },
  form: {
    gap: spacing.sm + 2,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  colHalf: {
    flex: 1,
    gap: 4,
  },
  colFull: {
    gap: 4,
  },
  fieldLabel: {
    ...typography.caption,
    fontSize: 11,
    fontFamily: fontFamilies.semibold,
    color: colors.textSecondary,
    marginLeft: 2,
  },
  inputWrapper: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm + 2,
    height: 44,
    gap: spacing.xs + 2,
  },
  inputWrapperFocused: {
    borderColor: colors.accent,
  },
  textInput: {
    flex: 1,
    ...typography.body,
    fontSize: 13,
    fontFamily: fontFamilies.medium,
    color: colors.textPrimary,
    height: '100%',
    paddingVertical: 0,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.successSubtle,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.success,
    gap: 6,
  },
  successMessage: {
    ...typography.caption,
    fontFamily: fontFamilies.semibold,
    color: colors.success,
  },
  saveButtonWrapper: {
    marginTop: spacing.xxs,
  },
}));
