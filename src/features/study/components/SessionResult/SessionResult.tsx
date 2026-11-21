import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Text } from '@/shared/ui';

import { RATING_I18N_KEYS, RATING_ORDER } from '../../constants';
import { useStyles } from './SessionResult.styles';
import type { SessionResultProps } from './SessionResult.types';

export const SessionResult = ({ stats, total, onDone }: SessionResultProps) => {
  const { t } = useTranslation();
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="h2" style={styles.centeredText}>
          {t('study.result.title')}
        </Text>
        <Text variant="body" color="secondary" style={styles.centeredText}>
          {t('study.result.reviewed', { total })}
        </Text>
      </View>

      <View style={styles.stats}>
        {RATING_ORDER.map((rating) => (
          <View key={rating} style={styles.row}>
            <Text variant="body">{t(RATING_I18N_KEYS[rating].label)}</Text>
            <Text variant="h3">{stats[rating]}</Text>
          </View>
        ))}
      </View>

      <Button label={t('study.result.done')} onPress={onDone} variant="primary" />
    </View>
  );
};
