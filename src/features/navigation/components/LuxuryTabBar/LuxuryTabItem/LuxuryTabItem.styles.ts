import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, radius }) => ({
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingVertical: spacing.xxs,
  },
  beaconContainer: {
    height: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxs,
  },
  beaconActive: {
    width: 18,
    height: 3,
    borderRadius: radius.xs,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 2,
  },
  beaconInactive: {
    width: 18,
    height: 3,
    backgroundColor: colors.transparent,
  },
  iconPill: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    height: 28,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.transparent,
    backgroundColor: colors.transparent,
  },
  iconPillActive: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    height: 28,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentSubtle,
  },
  label: {
    marginTop: spacing.xxs,
    fontSize: 11,
    textAlign: 'center',
  },
  labelActive: {
    marginTop: spacing.xxs,
    fontSize: 11,
    textAlign: 'center',
    fontFamily: fontFamilies.bold,
  },
  labelInactive: {
    marginTop: spacing.xxs,
    fontSize: 11,
    textAlign: 'center',
    fontFamily: fontFamilies.medium,
  },
}));
