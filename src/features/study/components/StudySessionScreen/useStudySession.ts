import { useCallback, useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import { Card } from '@/features/cards/types';
import { supabase } from '@/shared/lib/supabase';
import { createStudySession, submitCardRating } from '../../services/studySession';
import type { Rating, StudyCard, StudySession, StudySessionStats } from '../../types';
import { createInitialSm2State } from '../../lib/sm2';

const toStudyCard = (card: Card): StudyCard => ({
  id: card.id,
  question: card.front,
  answer: card.back,
  sm2: {
    repetitions: card.repetitions,
    intervalDays: card.intervalDays,
    easeFactor: card.easeFactor,
    dueAt: new Date(card.dueAt),
  },
});

export const useStudySession = (cards: Card[] | undefined, isLoading: boolean) => {
  const router = useRouter();

  const dueCards = useMemo(() => (cards ?? []).filter((c) => c.isDue).map(toStudyCard), [cards]);

  const allStudyCards = useMemo(() => (cards ?? []).map(toStudyCard), [cards]);

  const studyDeck = dueCards.length > 0 ? dueCards : allStudyCards;

  const [session, setSession] = useState<StudySession | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const start = useCallback(() => {
    if (studyDeck.length === 0) return;
    setSession(createStudySession(studyDeck));
    setIsFlipped(false);
  }, [studyDeck]);

  const flip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const rate = useCallback(
    async (rating: Rating) => {
      if (!session) return;
      const currentCard = session.cards[session.currentIndex];
      const updated = submitCardRating(session, rating);
      setSession(updated);
      setIsFlipped(false);

      // Persist SM-2 state to Supabase
      if (currentCard) {
        const updatedCard = updated.cards.find((c) => c.id === currentCard.id);
        if (updatedCard) {
          await supabase
            .from('cards')
            .update({
              repetitions: updatedCard.sm2.repetitions,
              interval_days: updatedCard.sm2.intervalDays,
              ease_factor: updatedCard.sm2.easeFactor,
              due_at: updatedCard.sm2.dueAt.toISOString(),
              last_reviewed_at: new Date().toISOString(),
            })
            .eq('id', currentCard.id);
        }
      }
    },
    [session],
  );

  const stats: StudySessionStats | null = useMemo(() => {
    if (!session?.isCompleted) return null;
    return session.results.reduce<StudySessionStats>(
      (acc, r) => ({ ...acc, [r.rating]: acc[r.rating] + 1 }),
      { again: 0, hard: 0, good: 0, easy: 0 },
    );
  }, [session]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const restart = useCallback(() => {
    if (studyDeck.length === 0) return;
    setSession(createStudySession(studyDeck));
    setIsFlipped(false);
  }, [studyDeck]);

  const currentCard = session ? (session.cards[session.currentIndex] ?? null) : null;
  const progress = session ? session.results.length / session.cards.length : 0;
  const totalCards = session?.cards.length ?? 0;
  const reviewedCards = session?.results.length ?? 0;

  return {
    isLoading,
    hasCards: studyDeck.length > 0,
    session,
    currentCard,
    isFlipped,
    progress,
    totalCards,
    reviewedCards,
    stats,
    start,
    flip,
    rate,
    restart,
    handleBack,
  };
};
