import { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import { ROUTES } from '@/shared/constants';
import { DEFAULT_DECK_SORT, DeckSort } from '../../constants';
import { useDecks } from '../../hooks/useDecks';
import { useDeleteDeck } from '../../hooks/useDeckMutations';
import { filterAndSortDecks } from '../../lib/deckList';

export const useDecksView = () => {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useDecks();
  const { mutate: removeDeck } = useDeleteDeck();

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<DeckSort>(DEFAULT_DECK_SORT);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const decks = useMemo(() => filterAndSortDecks(data ?? [], query, sort), [data, query, sort]);

  const handleCreate = () => {
    router.push(ROUTES.DECK_FORM);
  };

  // Тимчасово: тап по колоді відкриває редагування. Згодом відкриватиме картки.
  const handleOpen = (id: string) => {
    router.push({ pathname: ROUTES.DECK_FORM, params: { id } });
  };

  const handleDelete = (id: string) => {
    removeDeck(id);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  return {
    decks,
    query,
    setQuery,
    sort,
    setSort,
    isLoading,
    isRefreshing,
    errorMessage: error?.message,
    handleCreate,
    handleOpen,
    handleDelete,
    handleRefresh,
  };
};
