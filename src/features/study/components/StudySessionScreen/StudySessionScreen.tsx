import React, { useEffect } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react-native';
import { useCards } from '@/features/cards/hooks/useCards';
import { Screen } from '@/shared/ui/Screen';
import { Text } from '@/shared/ui/Text';
import { useTheme } from '@/theme';
import type { Rating } from '../../types';
import { useStudySession } from './useStudySession';
import { useStyles } from './StudySessionScreen.styles';
import type { StudySessionScreenParams } from './StudySessionScreen.types';

const FLIP_DURATION = 350;

const RATINGS: { key: Rating; labelKey: string }[] = [
  { key: 'again', labelKey: 'study.again' },
  { key: 'hard', labelKey: 'study.hard' },
  { key: 'good', labelKey: 'study.good' },
  { key: 'easy', labelKey: 'study.easy' },
];

export const StudySessionScreen = ({ deckId }: StudySessionScreenParams) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { data: cards, isLoading: cardsLoading } = useCards(deckId);
  const study = useStudySession(cards, cardsLoading);

  // Auto-start session when cards load
  useEffect(() => {
    if (!cardsLoading && study.hasCards && !study.session) {
      study.start();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardsLoading, study.hasCards]);

  // --- Flip animation ---
  const flipAnim = useSharedValue(0);

  useEffect(() => {
    flipAnim.value = withTiming(study.isFlipped ? 1 : 0, {
      duration: FLIP_DURATION,
      easing: Easing.inOut(Easing.ease),
    });
  }, [study.isFlipped, flipAnim]);

  const frontAnimStyle = useAnimatedStyle(() => ({
    opacity: interpolate(flipAnim.value, [0, 0.5, 0.5, 1], [1, 1, 0, 0]),
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(flipAnim.value, [0, 1], [0, 180])}deg` },
    ],
  }));

  const backAnimStyle = useAnimatedStyle(() => ({
    opacity: interpolate(flipAnim.value, [0, 0.5, 0.5, 1], [0, 0, 1, 1]),
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(flipAnim.value, [0, 1], [180, 360])}deg` },
    ],
  }));

  // --- Loading ---
  if (study.isLoading) {
    return (
      <Screen>
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} size="large" />
        </View>
      </Screen>
    );
  }

  // --- No cards ---
  if (!study.hasCards) {
    return (
      <Screen>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={study.handleBack}
            accessibilityRole="button"
            accessibilityLabel={t('deckDetails.back')}
          >
            <ArrowLeft size={20} color={colors.textPrimary} />
          </Pressable>
          <View style={styles.placeholder} />
          <View style={styles.placeholder} />
        </View>
        <View style={styles.center}>
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>{t('study.emptyTitle')}</Text>
            <Text style={styles.emptyDesc}>{t('study.emptyDesc')}</Text>
          </View>
        </View>
      </Screen>
    );
  }

  // --- Results screen ---
  if (study.session?.isCompleted && study.stats) {
    return (
      <Screen scrollable>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={study.handleBack}
            accessibilityRole="button"
            accessibilityLabel={t('deckDetails.back')}
          >
            <ArrowLeft size={20} color={colors.textPrimary} />
          </Pressable>
          <View style={styles.placeholder} />
          <View style={styles.placeholder} />
        </View>
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>{t('study.resultTitle')}</Text>
          <Text style={styles.resultSubtitle}>
            {t('study.resultSubtitle', { count: study.totalCards })}
          </Text>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: colors.danger }]}>{study.stats.again}</Text>
              <Text style={styles.statLabel}>{t('study.again')}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: colors.warning }]}>{study.stats.hard}</Text>
              <Text style={styles.statLabel}>{t('study.hard')}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: colors.success }]}>{study.stats.good}</Text>
              <Text style={styles.statLabel}>{t('study.good')}</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: colors.accent }]}>{study.stats.easy}</Text>
              <Text style={styles.statLabel}>{t('study.easy')}</Text>
            </View>
          </View>

          <View style={styles.resultActions}>
            <Pressable
              style={styles.primaryButton}
              onPress={study.restart}
              accessibilityRole="button"
              accessibilityLabel={t('study.studyAgain')}
            >
              <Text style={styles.primaryButtonText}>{t('study.studyAgain')}</Text>
            </Pressable>
            <Pressable
              style={styles.secondaryButton}
              onPress={study.handleBack}
              accessibilityRole="button"
              accessibilityLabel={t('study.backToDeck')}
            >
              <Text style={styles.secondaryButtonText}>{t('study.backToDeck')}</Text>
            </Pressable>
          </View>
        </View>
      </Screen>
    );
  }

  // --- Study session ---
  return (
    <Screen>
      <View style={styles.root}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={study.handleBack}
            accessibilityRole="button"
            accessibilityLabel={t('deckDetails.back')}
          >
            <ArrowLeft size={20} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.progressText}>
            {study.reviewedCards + 1} / {study.totalCards}
          </Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.progressBarContainer}>
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: `${study.progress * 100}%` }]} />
          </View>
        </View>

        <Pressable
          style={styles.cardContainer}
          onPress={study.flip}
          accessibilityRole="button"
          accessibilityLabel={study.isFlipped ? t('study.tapToFlipBack') : t('study.tapToFlip')}
        >
          {/* Front */}
          <Animated.View style={[styles.card, frontAnimStyle, { position: 'absolute' }]}>
            <Text style={styles.cardLabel}>{t('study.question')}</Text>
            <Text style={styles.cardText}>{study.currentCard?.question}</Text>
            <Text style={styles.tapHint}>{t('study.tapToFlip')}</Text>
          </Animated.View>

          {/* Back */}
          <Animated.View style={[styles.card, backAnimStyle]}>
            <Text style={styles.cardLabel}>{t('study.answer')}</Text>
            <Text style={styles.cardText}>{study.currentCard?.answer}</Text>
          </Animated.View>
        </Pressable>

        {study.isFlipped ? (
          <View style={styles.ratingContainer}>
            <View style={styles.ratingRow}>
              {RATINGS.map((r) => {
                const btnStyle =
                  r.key === 'again'
                    ? styles.ratingAgain
                    : r.key === 'hard'
                      ? styles.ratingHard
                      : r.key === 'good'
                        ? styles.ratingGood
                        : styles.ratingEasy;
                const txtStyle =
                  r.key === 'again'
                    ? styles.ratingAgainText
                    : r.key === 'hard'
                      ? styles.ratingHardText
                      : r.key === 'good'
                        ? styles.ratingGoodText
                        : styles.ratingEasyText;
                return (
                  <Pressable
                    key={r.key}
                    style={[styles.ratingButton, btnStyle]}
                    onPress={() => {
                      void study.rate(r.key);
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={t(r.labelKey)}
                  >
                    <Text style={[styles.ratingLabel, txtStyle]}>{t(r.labelKey)}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}
      </View>
    </Screen>
  );
};
