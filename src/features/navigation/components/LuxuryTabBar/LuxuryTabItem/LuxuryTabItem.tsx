import React, { useCallback } from 'react';
import { Pressable, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Text } from '@/shared/ui/Text';
import { useStyles } from './LuxuryTabItem.styles';
import { LuxuryTabItemProps } from './LuxuryTabItem.types';

export const LuxuryTabItem = ({
  title,
  focused,
  onPress,
  onLongPress,
  accessibilityLabel,
  icon,
}: LuxuryTabItemProps) => {
  const styles = useStyles();

  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
    onPress();
  }, [onPress]);

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={handlePress}
      onLongPress={onLongPress}
      style={styles.tabButton}
    >
      <View style={styles.beaconContainer}>
        <View style={focused ? styles.beaconActive : styles.beaconInactive} />
      </View>
      <View style={focused ? styles.iconPillActive : styles.iconPill}>{icon}</View>
      <Text
        variant="small"
        color={focused ? 'accent' : 'tertiary'}
        style={focused ? styles.labelActive : styles.labelInactive}
        numberOfLines={1}
      >
        {title}
      </Text>
    </Pressable>
  );
};
