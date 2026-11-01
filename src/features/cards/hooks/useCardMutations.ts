import { QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/shared/constants';
import { cardsApi } from '../services/cards.api';
import { cardListKey } from '../lib/cardQueryKeys';
import { Card, CardInput } from '../types';

interface UpdateCardVariables {
  id: string;
  input: CardInput;
}

// Зміна карток оновлює і списки колод (лічильники карток та повторень)
const invalidateCardData = (queryClient: QueryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CARDS }),
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DECKS }),
  ]);

export const useCreateCard = (deckId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CardInput) => cardsApi.createCard(deckId, input),
    onSuccess: () => invalidateCardData(queryClient),
  });
};

export const useUpdateCard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: UpdateCardVariables) => cardsApi.updateCard(id, input),
    onSuccess: () => invalidateCardData(queryClient),
  });
};

// Оптимістичне видалення: картка зникає одразу, при помилці повертається
export const useDeleteCard = (deckId: string) => {
  const queryClient = useQueryClient();
  const listKey = cardListKey(deckId);

  return useMutation({
    mutationFn: (id: string) => cardsApi.deleteCard(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: listKey });
      const previous = queryClient.getQueryData<Card[]>(listKey);
      queryClient.setQueryData<Card[]>(listKey, (old) => old?.filter((card) => card.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(listKey, context.previous);
      }
    },
    onSettled: () => invalidateCardData(queryClient),
  });
};
