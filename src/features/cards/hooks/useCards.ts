import { useQuery } from '@tanstack/react-query';
import { cardsApi } from '../services/cards.api';
import { cardListKey } from '../lib/cardQueryKeys';

export const useCards = (deckId?: string) =>
  useQuery({
    queryKey: cardListKey(deckId),
    queryFn: () => cardsApi.getCards(deckId as string),
    enabled: Boolean(deckId),
  });

export const useCard = (deckId?: string, cardId?: string) => {
  const { data, isLoading } = useCards(deckId);
  const card = cardId ? data?.find((item) => item.id === cardId) : undefined;
  return { card, isLoading };
};
