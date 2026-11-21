import { supabase } from '@/shared/lib';

import { RATING_TO_DB } from '../constants';
import type { Rating, StudyCard } from '../types';
import { StudyApiError } from './study.error';
import { mapSm2ToColumns } from './studyCard.mapper';

export interface SubmitReviewParams {
  userId: string;
  /** Картка з уже оновленим SM-2 станом */
  card: StudyCard;
  rating: Rating;
}

/** Зберігає новий SM-2 стан картки та запис в історії повторень. */
export const submitReview = async ({ userId, card, rating }: SubmitReviewParams): Promise<void> => {
  const { error: cardError } = await supabase
    .from('cards')
    .update(mapSm2ToColumns(card.sm2))
    .eq('id', card.id);

  if (cardError) throw new StudyApiError(cardError.message, cardError.code);

  const { error: reviewError } = await supabase.from('card_reviews').insert({
    card_id: card.id,
    user_id: userId,
    rating: RATING_TO_DB[rating],
  });

  if (reviewError) throw new StudyApiError(reviewError.message, reviewError.code);
};
