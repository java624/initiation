import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/features/auth';
import { QUERY_KEYS } from '@/shared/constants';
import { decksApi } from '../services/decks.api';
import { deckListKey } from '../lib/deckQueryKeys';
import { DeckInput, DeckWithStats } from '../types';

interface UpdateDeckVariables {
  id: string;
  input: DeckInput;
}

export const useCreateDeck = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: DeckInput) => decksApi.createDeck(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DECKS }),
  });
};

export const useUpdateDeck = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: UpdateDeckVariables) => decksApi.updateDeck(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DECKS }),
  });
};

// Оптимістичне видалення: колода зникає зі списку одразу, при помилці повертається
export const useDeleteDeck = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const listKey = deckListKey(user?.id);

  return useMutation({
    mutationFn: (id: string) => decksApi.deleteDeck(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: listKey });
      const previous = queryClient.getQueryData<DeckWithStats[]>(listKey);
      queryClient.setQueryData<DeckWithStats[]>(listKey, (old) =>
        old?.filter((deck) => deck.id !== id),
      );
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(listKey, context.previous);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.DECKS }),
  });
};
