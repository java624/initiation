import { Pressable, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';

import { Text } from '@/shared/ui';

import { RatingButtons } from '../RatingButtons';
import { useStyles } from './StudyCard.styles';
import type { StudyCardProps } from './StudyCard.types';
import { useStudyCard } from './useStudyCard';

/**
 * Картка з перевертанням. Після перевороту показує кнопки оцінки.
 * На екрані використовуй з key={card.id}, щоб кожна нова картка починалась з лицьової сторони.
 */
export const StudyCard = ({ question, answer, onRate }: StudyCardProps) => {
  const { t } = useTranslation();
  const styles = useStyles();
  const { isFlipped, frontStyle, backStyle, handleFlip } = useStudyCard();

  const accessibilityLabel = isFlipped
    ? t('study.card.revealedA11y', { question, answer })
    : t('study.card.flipA11y');

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.cardArea}
        onPress={handleFlip}
        disabled={isFlipped}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={isFlipped ? undefined : t('study.card.flipHint')}
        accessibilityState={{ disabled: isFlipped }}
      >
        <Animated.View style={[styles.face, frontStyle]}>
          <Text variant="caption">{t('study.card.question')}</Text>
          <Text variant="h2">{question}</Text>
          <Text variant="caption">{t('study.card.tapToFlip')}</Text>
        </Animated.View>
        <Animated.View style={[styles.face, backStyle]}>
          <Text variant="caption">{t('study.card.answer')}</Text>
          <Text variant="h2">{answer}</Text>
        </Animated.View>
      </Pressable>
      {isFlipped ? <RatingButtons onRate={onRate} /> : null}
    </View>
  );
};
