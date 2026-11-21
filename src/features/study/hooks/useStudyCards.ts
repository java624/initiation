import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/shared/constants';

import { fetchStudyCards } from '../services/studyCards.api';

export const useStudyCards = (deckId: string) =>
  useQuery({
    queryKey: QUERY_KEYS.studyCards(deckId),
    queryFn: () => fetchStudyCards(deckId),
    // Кеш не тримаємо після виходу з екрана: нова сесія завжди стартує зі свіжих SM-2 станів
    gcTime: 0,
  });
