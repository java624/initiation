import { randomUUID } from 'expo-crypto';
import { useMemo } from 'react';

import { getDueCards } from '../lib/dueCards';
import { calculateSessionStats } from '../lib/sessionStats';
import {
  selectCurrentCard,
  selectRate,
  selectReset,
  selectSession,
  selectStart,
  useStudySessionStore,
} from '../store/studySession.store';
import type { Rating, StudyCard, StudySessionStats } from '../types';

interface UseStudySessionResult {
  currentCard: StudyCard | null;
  total: number;
  answered: number;
  progress: number;
  isActive: boolean;
  isCompleted: boolean;
  stats: StudySessionStats;
  /** Запускає сесію з due-карток. Повертає false, якщо повторювати нічого. */
  start: (cards: StudyCard[], dailyGoal?: number) => boolean;
  rate: (rating: Rating) => void;
  reset: () => void;
}

export const useStudySession = (): UseStudySessionResult => {
  const session = useStudySessionStore(selectSession);
  const currentCard = useStudySessionStore(selectCurrentCard);
  const startSession = useStudySessionStore(selectStart);
  const rateCard = useStudySessionStore(selectRate);
  const reset = useStudySessionStore(selectReset);

  const results = session?.results;
  const stats = useMemo(() => calculateSessionStats(results ?? []), [results]);

  const total = session?.cards.length ?? 0;
  const answered = results?.length ?? 0;

  const start = (cards: StudyCard[], dailyGoal?: number): boolean => {
    const dueCards = getDueCards(cards, new Date(), dailyGoal);
    if (dueCards.length === 0) return false;

    startSession(dueCards, randomUUID());
    return true;
  };

  const rate = (rating: Rating): void => rateCard(rating);

  return {
    currentCard,
    total,
    answered,
    progress: total === 0 ? 0 : answered / total,
    isActive: session !== null && !session.isCompleted,
    isCompleted: session?.isCompleted ?? false,
    stats,
    start,
    rate,
    reset,
  };
};
