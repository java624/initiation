import { ActivityIndicator, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { EmptyState, ErrorState, Screen, Text } from '@/shared/ui';

import { SessionResult } from '../SessionResult';
import { StudyCard } from '../StudyCard';
import { useStyles } from './StudySessionScreen.styles';
import type { StudySessionScreenProps } from './StudySessionScreen.types';
import { useStudySessionScreen } from './useStudySessionScreen';

export const StudySessionScreen = ({ deckId, dailyGoal, onFinish }: StudySessionScreenProps) => {
  const { t } = useTranslation();
  const styles = useStyles();
  const { status, currentCard, answered, total, stats, handleRate, handleRetry } =
    useStudySessionScreen({ deckId, dailyGoal });

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <View style={styles.centered}>
            <ActivityIndicator accessibilityLabel={t('common.loading')} />
          </View>
        );
      case 'error':
        return (
          <ErrorState
            title={t('study.session.error.title')}
            message={t('study.session.error.message')}
            retryLabel={t('common.retry')}
            onRetry={handleRetry}
          />
        );
      case 'empty':
        return (
          <EmptyState
            title={t('study.session.empty.title')}
            description={t('study.session.empty.description')}
            actionLabel={t('common.back')}
            onAction={onFinish}
          />
        );
      case 'completed':
        return <SessionResult stats={stats} total={total} onDone={onFinish} />;
      case 'active':
        return currentCard ? (
          <View style={styles.container}>
            <Text variant="caption" color="secondary" style={styles.progress}>
              {t('study.session.progress', { current: answered + 1, total })}
            </Text>
            <StudyCard
              key={currentCard.id}
              question={currentCard.question}
              answer={currentCard.answer}
              onRate={handleRate}
            />
          </View>
        ) : null;
    }
  };

  return <Screen keyboardAware={false}>{renderContent()}</Screen>;
};
