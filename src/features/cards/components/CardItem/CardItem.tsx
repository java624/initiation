import React from 'react';
import { Pressable, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useTranslation } from 'react-i18next';
import { Trash2 } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { useCardItem } from './useCardItem';
import { useStyles } from './CardItem.styles';
import { CardItemProps } from './CardItem.types';

export const CardItem = (props: CardItemProps) => {
  const { card } = props;
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { swipeRef, handlePress, handleDelete } = useCardItem(props);

  const renderRightActions = () => (
    <Pressable
      style={styles.deleteAction}
      onPress={handleDelete}
      accessibilityRole="button"
      accessibilityLabel={t('common.delete')}
    >
      <Trash2 size={22} color={colors.onAccent} />
      <Text style={styles.deleteText}>{t('common.delete')}</Text>
    </Pressable>
  );

  return (
    <ReanimatedSwipeable
      ref={swipeRef}
      renderRightActions={renderRightActions}
      overshootRight={false}
      containerStyle={styles.swipe}
    >
      <Pressable
        style={styles.card}
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityLabel={card.front}
      >
        <View style={styles.texts}>
          <Text style={styles.front} numberOfLines={2}>
            {card.front}
          </Text>
          <Text style={styles.back} numberOfLines={2}>
            {card.back}
          </Text>
          {card.example ? (
            <Text style={styles.example} numberOfLines={2}>
              {card.example}
            </Text>
          ) : null}
        </View>
        {card.isDue ? (
          <View style={styles.dueBadge}>
            <Text style={styles.dueText}>{t('card.due')}</Text>
          </View>
        ) : null}
      </Pressable>
    </ReanimatedSwipeable>
  );
};
