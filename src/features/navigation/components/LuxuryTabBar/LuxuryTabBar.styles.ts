import { ViewStyle } from 'react-native';
import { makeStyles } from '@/theme/makeStyles';

interface StyleProps {
  bottomInset?: number;
}

type TabBarStyles = {
  outerContainer: ViewStyle;
  innerContainer: ViewStyle;
  backgroundGradient: ViewStyle;
  topRimHighlight: ViewStyle;
  tabsRow: ViewStyle;
};

export const useStyles = makeStyles<TabBarStyles, StyleProps>(
  ({ colors, radius, spacing }, props) => ({
    outerContainer: {
      backgroundColor: colors.surface,
      borderTopLeftRadius: radius.xxl,
      borderTopRightRadius: radius.xxl,
      borderTopWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.textPrimary,
      shadowOffset: { width: 0, height: -6 },
      shadowOpacity: 0.08,
      shadowRadius: 18,
      elevation: 16,
    },
    innerContainer: {
      borderTopLeftRadius: radius.xxl,
      borderTopRightRadius: radius.xxl,
      overflow: 'hidden',
      position: 'relative',
      paddingBottom: props?.bottomInset ?? spacing.sm,
    },
    backgroundGradient: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    topRimHighlight: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 1,
    },
    tabsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingTop: spacing.xxs,
      paddingHorizontal: spacing.xxs,
    },
  }),
);
