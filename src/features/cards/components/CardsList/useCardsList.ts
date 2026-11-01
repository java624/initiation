import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/shared/constants';
import { useCards } from '../../hooks/useCards';
import { useDeleteCard } from '../../hooks/useCardMutations';

export const useCardsList = (deckId: string) => {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useCards(deckId);
  const { mutate: removeCard } = useDeleteCard(deckId);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleAdd = () => {
    router.push({ pathname: ROUTES.CARD_FORM, params: { deckId } });
  };

  const handleEdit = (id: string) => {
    router.push({ pathname: ROUTES.CARD_FORM, params: { deckId, id } });
  };

  const handleDelete = (id: string) => {
    removeCard(id);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  return {
    cards: data ?? [],
    isLoading,
    isRefreshing,
    errorMessage: error?.message,
    handleAdd,
    handleEdit,
    handleDelete,
    handleRefresh,
  };
};
