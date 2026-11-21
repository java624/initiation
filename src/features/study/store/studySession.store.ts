import { create } from 'zustand';

import { createStudySession, submitCardRating } from '../services/studySession';
import type { Rating, StudyCard, StudySession } from '../types';

interface StudySessionState {
  session: StudySession | null;
  start: (cards: StudyCard[], id: string, now?: Date) => void;
  rate: (rating: Rating, now?: Date) => void;
  reset: () => void;
}

export interface ReviewedCard {
  /** Картка з уже оновленим SM-2 станом */
  card: StudyCard;
  rating: Rating;
}

/**
 * Стан активної сесії навчання. Лише в пам'яті (не персиститься):
 * результати оцінок і оновлені SM-2 стани зберігаються окремо через reviews.api.
 * Тому проблеми серіалізації Date тут немає.
 */
export const useStudySessionStore = create<StudySessionState>()((set) => ({
  session: null,
  start: (cards, id, now) => set({ session: createStudySession(cards, id, now) }),
  rate: (rating, now) =>
    set((state) =>
      state.session ? { session: submitCardRating(state.session, rating, now) } : state,
    ),
  reset: () => set({ session: null }),
}));

// Селектори: компонент підписується лише на те, що йому потрібно
export const selectSession = (state: StudySessionState): StudySession | null => state.session;

export const selectCurrentCard = (state: StudySessionState): StudyCard | null =>
  state.session?.cards[state.session.currentIndex] ?? null;

/** Остання оцінена картка (вже з оновленим SM-2) і поставлена їй оцінка. */
export const selectLastReviewed = (state: StudySessionState): ReviewedCard | null => {
  const { session } = state;
  if (!session || session.results.length === 0) return null;

  // Оцінки йдуть послідовно, тож i-й результат відповідає i-й картці
  const lastIndex = session.results.length - 1;
  const card = session.cards[lastIndex];
  const result = session.results[lastIndex];

  return card && result ? { card, rating: result.rating } : null;
};

export const selectStart = (state: StudySessionState): StudySessionState['start'] => state.start;
export const selectRate = (state: StudySessionState): StudySessionState['rate'] => state.rate;
export const selectReset = (state: StudySessionState): StudySessionState['reset'] => state.reset;
