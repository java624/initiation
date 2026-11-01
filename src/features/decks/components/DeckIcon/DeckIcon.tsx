import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { DECK_ICON_SIZE, DECK_ICONS } from '../../constants';
import { getDeckColors } from '../../lib/deckColors';
import { useStyles } from './DeckIcon.styles';
import { DeckIconProps } from './DeckIcon.types';

const SOFT_STYLE = {
  purple: 'softPurple',
  green: 'softGreen',
  amber: 'softAmber',
  rose: 'softRose',
  slate: 'softSlate',
} as const;

export const DeckIcon = ({ icon, color, size = 'md' }: DeckIconProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const Icon = DECK_ICONS[icon];
  const tint = getDeckColors(colors, color);

  return (
    <View style={[styles.base, styles[size], styles[SOFT_STYLE[color]]]}>
      <Icon size={DECK_ICON_SIZE[size]} color={tint.main} />
    </View>
  );
};
