import React from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { DECK_COLOR_KEYS, DECK_ICON_KEYS } from '../../constants';
import { DeckIcon } from '../DeckIcon';
import { useStyles } from './DeckAppearancePicker.styles';
import { DeckAppearancePickerProps } from './DeckAppearancePicker.types';

const DOT_STYLE = {
  purple: 'dotPurple',
  green: 'dotGreen',
  amber: 'dotAmber',
  rose: 'dotRose',
  slate: 'dotSlate',
} as const;

export const DeckAppearancePicker = ({
  color,
  icon,
  onColorChange,
  onIconChange,
}: DeckAppearancePickerProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <Text style={styles.label}>{t('deck.colorLabel')}</Text>
      <View style={styles.row}>
        {DECK_COLOR_KEYS.map((key) => {
          const selected = key === color;
          return (
            <Pressable
              key={key}
              style={[styles.dot, styles[DOT_STYLE[key]], selected && styles.dotSelected]}
              onPress={() => onColorChange(key)}
              accessibilityRole="button"
              accessibilityLabel={t(`deck.colors.${key}`)}
              accessibilityState={{ selected }}
            >
              {selected ? <Check size={18} color={colors.onAccent} /> : null}
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>{t('deck.iconLabel')}</Text>
      <View style={styles.row}>
        {DECK_ICON_KEYS.map((key) => {
          const selected = key === icon;
          return (
            <Pressable
              key={key}
              style={[styles.iconOption, selected && styles.iconOptionSelected]}
              onPress={() => onIconChange(key)}
              accessibilityRole="button"
              accessibilityLabel={t(`deck.icons.${key}`)}
              accessibilityState={{ selected }}
            >
              <DeckIcon icon={key} color={color} size="sm" />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};
