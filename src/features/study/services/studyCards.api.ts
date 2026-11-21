import { supabase } from '@/shared/lib';

import type { StudyCard } from '../types';
import { StudyApiError } from './study.error';
import { mapCardRow } from './studyCard.mapper';
import type { CardRow } from './studyCard.mapper';

const CARD_COLUMNS =
  'id, front, back, interval_days, repetition_number, easiness_factor, next_review_at';

/** Усі картки колоди. Відбір «на сьогодні» робить getDueCards на клієнті. */
export const fetchStudyCards = async (deckId: string): Promise<StudyCard[]> => {
  const { data, error } = await supabase
    .from('cards')
    .select(CARD_COLUMNS)
    .eq('deck_id', deckId)
    .order('next_review_at', { ascending: true });

  if (error) throw new StudyApiError(error.message, error.code);

  // Клієнт без згенерованих типів Supabase: типізуємо відповідь вручну
  return ((data ?? []) as CardRow[]).map(mapCardRow);
};
