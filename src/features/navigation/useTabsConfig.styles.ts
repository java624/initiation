import { makeStyles } from '@/theme/makeStyles';
import { fontFamilies } from '@/theme/tokens/typography';

export const useStyles = makeStyles(({ colors, spacing, typography }) => ({
  sceneContainer: {
    backgroundColor: colors.background,
  },
  tabBar: {
    paddingTop: spacing.xs,
    backgroundColor: colors.transparent,
    borderTopWidth: 0,
  },
  tabLabel: {
    ...typography.small,
    fontFamily: fontFamilies.semibold,
  },
}));
