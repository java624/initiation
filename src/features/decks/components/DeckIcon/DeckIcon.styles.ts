import { makeStyles } from '@/theme/makeStyles';

export const useStyles = makeStyles(({ colors, radius }) => ({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  sm: { width: 36, height: 36 },
  md: { width: 48, height: 48 },
  softPurple: { backgroundColor: colors.accentSubtle },
  softGreen: { backgroundColor: colors.successSubtle },
  softAmber: { backgroundColor: colors.warningSubtle },
  softRose: { backgroundColor: colors.dangerSubtle },
  softSlate: { backgroundColor: colors.surfaceSecondary },
}));
