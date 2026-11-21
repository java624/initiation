import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui';

import { RATING_I18N_KEYS, RATING_ORDER } from '../../constants';
import type { Rating } from '../../types';
import { useStyles } from './RatingButtons.styles';
import type { RatingButtonsProps } from './RatingButtons.types';

const RATING_VARIANT: Record<Rating, 'primary' | 'secondary'> = {
  again: 'secondary',
  hard: 'secondary',
  good: 'primary',
  easy: 'secondary',
};

export const RatingButtons = ({ onRate }: RatingButtonsProps) => {
  const { t } = useTranslation();
  const styles = useStyles();

  const handlePress = (rating: Rating) => () => onRate(rating);

  return (
    <View style={styles.row}>
      {RATING_ORDER.map((rating) => (
        <View key={rating} style={styles.item}>
          <Button
            label={t(RATING_I18N_KEYS[rating].label)}
            variant={RATING_VARIANT[rating]}
            onPress={handlePress(rating)}
          />
        </View>
      ))}
    </View>
  );
};
