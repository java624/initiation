import { StyleSheet, ViewStyle } from 'react-native';
import { makeStyles } from '@/theme/makeStyles';

interface StyleProps {
  bottomInset?: number;
}

type TabBarStyles = {
  outerContainer: ViewStyle;
  blurBackground: ViewStyle;
  gradientOverlay: ViewStyle;
  topRimHighlight: ViewStyle;
  tabsRow: ViewStyle;
};

export const useStyles = makeStyles<TabBarStyles, StyleProps>(({ colors, spacing }, props) => ({
  outerContainer: {
    position: 'relative',
    width: '100%',
    backgroundColor: colors.glassBackground,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.glassBorder,
    paddingBottom: props?.bottomInset ?? spacing.sm,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 8,
  },
  blurBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradientOverlay: {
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
}));
