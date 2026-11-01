import { useRef } from 'react';
import { Alert } from 'react-native';
import { SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useTranslation } from 'react-i18next';
import { DeckCardProps } from './DeckCard.types';

export const useDeckCard = ({ deck, onPress, onDelete }: DeckCardProps) => {
  const { t } = useTranslation();
  const swipeRef = useRef<SwipeableMethods>(null);

  const closeSwipe = () => swipeRef.current?.close();

  const handlePress = () => onPress(deck.id);

  // Видалення завжди з підтвердженням
  const handleDelete = () => {
    Alert.alert(
      t('deck.deleteTitle'),
      t('deck.deleteMessage', { name: deck.name }),
      [
        { text: t('common.cancel'), style: 'cancel', onPress: closeSwipe },
        { text: t('common.delete'), style: 'destructive', onPress: () => onDelete(deck.id) },
      ],
      { cancelable: true, onDismiss: closeSwipe },
    );
  };

  return { swipeRef, handlePress, handleDelete };
};
