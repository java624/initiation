import { useEffect, useState } from 'react';

import { useSessionStore } from '@/store';

import { useStudyCards } from '../../hooks/useStudyCards';
import { useStudySession } from '../../hooks/useStudySession';
import { useSubmitReview } from '../../hooks/useSubmitReview';
import { selectLastReviewed, useStudySessionStore } from '../../store/studySession.store';
import type { Rating } from '../../types';
import type { StudySessionScreenStatus } from './StudySessionScreen.types';

interface UseStudySessionScreenParams {
  deckId: string;
  dailyGoal?: number;
}

export const useStudySessionScreen = ({ deckId, dailyGoal }: UseStudySessionScreenParams) => {
  const userId = useSessionStore((state) => state.user?.id);
  const { data: cards, isLoading, isError, refetch } = useStudyCards(deckId);
  const { mutate: submitReview } = useSubmitReview();

  const studySession = useStudySession();
  const { isActive, isCompleted, start, reset, rate } = studySession;
  const [hasNothingToReview, setHasNothingToReview] = useState(false);

  const hasSession = isActive || isCompleted;

  // Запускаємо сесію, коли картки завантажились і сесії ще немає
  useEffect(() => {
    if (isLoading || isError || !cards || hasSession) return;

    // TODO: Refactor session initialization and review hasNothingToReview state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasNothingToReview(!start(cards, dailyGoal));
  }, [cards, dailyGoal, hasSession, isError, isLoading, start]);

  // Виходимо з екрана: скидаємо сесію
  useEffect(() => reset, [reset]);

  const handleRate = (rating: Rating) => {
    rate(rating);

    // Зберігаємо кожну оцінку одразу, щоб вихід посеред сесії нічого не втрачав
    const reviewed = selectLastReviewed(useStudySessionStore.getState());
    if (reviewed && userId) {
      submitReview({ userId, card: reviewed.card, rating: reviewed.rating });
    }
  };

  const handleRetry = () => {
    void refetch();
  };

  const getStatus = (): StudySessionScreenStatus => {
    if (isLoading) return 'loading';
    if (isError) return 'error';
    if (isCompleted) return 'completed';
    if (isActive) return 'active';
    return hasNothingToReview ? 'empty' : 'loading';
  };

  return { ...studySession, status: getStatus(), handleRate, handleRetry };
};
