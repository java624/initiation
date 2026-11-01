import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/features/auth';
import { decksApi } from '../services/decks.api';
import { deckListKey } from '../lib/deckQueryKeys';

export const useDecks = () => {
  const { user } = useAuth();
  const userId = user?.id;

  return useQuery({
    queryKey: deckListKey(userId),
    queryFn: decksApi.getDecks,
    enabled: Boolean(userId),
  });
};

export const useDeck = (deckId?: string) => {
  const { data, isLoading, error } = useDecks();
  const deck = deckId ? data?.find((item) => item.id === deckId) : undefined;
  return { deck, isLoading, error };
};
