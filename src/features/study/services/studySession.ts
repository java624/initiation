import { calculateNextReview } from '../lib/sm2';
import type { Rating, StudyCard, StudySession } from '../types';

/**
 * id передаємо ззовні, щоб сервіс залишався чистим і не залежав від crypto
 * (crypto.randomUUID недоступний у Hermes). У хуку: randomUUID() з expo-crypto.
 */
export const createStudySession = (
  cards: StudyCard[],
  id: string,
  now: Date = new Date(),
): StudySession => ({
  id,
  currentIndex: 0,
  results: [],
  cards,
  startedAt: now,
  completedAt: null,
  isCompleted: false,
});

export const submitCardRating = (
  session: StudySession,
  rating: Rating,
  now: Date = new Date(),
): StudySession => {
  if (session.isCompleted) return session;

  const currentCard = session.cards[session.currentIndex];
  if (!currentCard) return session;

  const nextIndex = session.currentIndex + 1;
  const isLastCard = nextIndex >= session.cards.length;

  const updatedCard: StudyCard = {
    ...currentCard,
    sm2: calculateNextReview(currentCard.sm2, rating, now),
  };

  return {
    ...session,
    cards: session.cards.map((card, index) =>
      index === session.currentIndex ? updatedCard : card,
    ),
    results: [...session.results, { cardId: currentCard.id, rating }],
    currentIndex: nextIndex,
    isCompleted: isLastCard,
    completedAt: isLastCard ? now : null,
  };
};
