import { useRef } from 'react';
import { Alert } from 'react-native';
import { SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useTranslation } from 'react-i18next';
import { CardItemProps } from './CardItem.types';

export const useCardItem = ({ card, onPress, onDelete }: CardItemProps) => {
  const { t } = useTranslation();
  const swipeRef = useRef<SwipeableMethods>(null);

  const closeSwipe = () => swipeRef.current?.close();

  const handlePress = () => onPress(card.id);

  const handleDelete = () => {
    Alert.alert(
      t('card.deleteTitle'),
      t('card.deleteMessage', { front: card.front }),
      [
        { text: t('common.cancel'), style: 'cancel', onPress: closeSwipe },
        { text: t('common.delete'), style: 'destructive', onPress: () => onDelete(card.id) },
      ],
      { cancelable: true, onDismiss: closeSwipe },
    );
  };

  return { swipeRef, handlePress, handleDelete };
};
