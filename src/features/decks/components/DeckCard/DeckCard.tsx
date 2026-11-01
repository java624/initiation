import React from 'react';
import { Pressable, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Trash2 } from 'lucide-react-native';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import { DeckIcon } from '../DeckIcon';
import { useDeckCard } from './useDeckCard';
import { useStyles } from './DeckCard.styles';
import { DeckCardProps } from './DeckCard.types';

export const DeckCard = (props: DeckCardProps) => {
  const { deck } = props;
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { swipeRef, handlePress, handleDelete } = useDeckCard(props);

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
        accessibilityLabel={deck.name}
      >
        <DeckIcon icon={deck.icon} color={deck.color} />
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {deck.name}
          </Text>
          {deck.description ? (
            <Text style={styles.description} numberOfLines={1}>
              {deck.description}
            </Text>
          ) : null}
          <View style={styles.stats}>
            <Text style={styles.statText}>{t('deck.cardsCount', { count: deck.cardsCount })}</Text>
            {deck.dueCount > 0 ? (
              <View style={styles.dueBadge}>
                <Text style={styles.dueText}>{t('deck.dueCount', { count: deck.dueCount })}</Text>
              </View>
            ) : null}
          </View>
        </View>
        <ChevronRight size={20} color={colors.textTertiary} />
      </Pressable>
    </ReanimatedSwipeable>
  );
};
