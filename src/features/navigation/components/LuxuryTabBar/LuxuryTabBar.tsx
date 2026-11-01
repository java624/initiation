import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/theme';
import { LuxuryTabItem } from './LuxuryTabItem';
import { useStyles } from './LuxuryTabBar.styles';
import { LuxuryTabBarProps } from './LuxuryTabBar.types';

export const LuxuryTabBar = ({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets: propInsets,
}: LuxuryTabBarProps) => {
  const { colors, isDark } = useTheme();
  const screenInsets = useSafeAreaInsets();
  const effectiveBottomInset = Math.max(propInsets?.bottom ?? 0, screenInsets.bottom, 12);
  const styles = useStyles({ bottomInset: effectiveBottomInset });

  return (
    <View style={styles.outerContainer}>
      <BlurView
        intensity={isDark ? 65 : 75}
        tint={isDark ? 'dark' : 'light'}
        style={styles.blurBackground}
      />
      <LinearGradient
        colors={[colors.glassTintStart, colors.glassTintEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientOverlay}
      />
      <LinearGradient
        colors={[colors.transparent, colors.glassRimLight, colors.transparent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.topRimHighlight}
      />
      <View style={styles.tabsRow} role="tablist">
        {state.routes.map((route, index) => {
          const descriptor = descriptors[route.key];
          const { options } = descriptor;

          const isHidden = (options as { hidden?: boolean }).hidden;
          if (isHidden) {
            return null;
          }

          const focused = index === state.index;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!focused && !event.defaultPrevented) {
              if (typeof navigateToTab === 'function') {
                navigateToTab(route.key);
              } else {
                descriptor.navigation.navigate(route.name);
              }
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          const title =
            typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : (options.title ?? route.name);

          const icon = options.tabBarIcon
            ? options.tabBarIcon({
                focused,
                color: focused ? colors.accent : colors.textTertiary,
                size: focused ? 22 : 20,
              })
            : null;

          return (
            <LuxuryTabItem
              key={route.key}
              routeKey={route.key}
              name={route.name}
              title={title}
              focused={focused}
              onPress={onPress}
              onLongPress={onLongPress}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              icon={icon}
            />
          );
        })}
      </View>
    </View>
  );
};
