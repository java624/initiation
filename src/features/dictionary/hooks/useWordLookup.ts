import { useCallback, useEffect, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { decksApi, DeckWithStats } from '@/features/decks';
import { dictionaryApi } from '../services/dictionary.api';
import { DictionaryEntry } from '../types';

export const useWordLookup = () => {
  const [query, setQuery] = useState('');
  const [entry, setEntry] = useState<DictionaryEntry | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [decks, setDecks] = useState<DeckWithStats[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [addedDeckId, setAddedDeckId] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Focus',
    'Resilience',
    'Eloquent',
    'Ambition',
    'Serendipity',
  ]);

  // Завантажуємо колоди для вибору при додаванні
  useEffect(() => {
    let isMounted = true;
    decksApi
      .getDecks()
      .then((data: DeckWithStats[]) => {
        if (isMounted) setDecks(data);
      })
      .catch(() => undefined);

    return () => {
      isMounted = false;
    };
  }, []);

  const search = useCallback(
    async (wordToSearch?: string) => {
      const target = (wordToSearch ?? query).trim();
      if (!target) return;

      setIsLoading(true);
      setError(null);
      setAddedDeckId(null);

      try {
        const result = await dictionaryApi.lookupWord(target);
        setEntry(result);
        setQuery(target);

        // Оновлюємо історію пошуків
        setRecentSearches((prev) => {
          const filtered = prev.filter((w) => w.toLowerCase() !== target.toLowerCase());
          return [target, ...filtered].slice(0, 8);
        });
      } catch (err: unknown) {
        setEntry(null);
        setError(err instanceof Error ? err.message : 'Не вдалося знайти слово');
      } finally {
        setIsLoading(false);
      }
    },
    [query],
  );

  const addToDeck = useCallback(
    async (deckId: string, customBack?: string, customExample?: string): Promise<boolean> => {
      if (!entry) return false;
      setIsAdding(true);
      try {
        const firstMeaning = entry.meanings[0];
        const firstDef = firstMeaning?.definitions[0];
        const back = customBack || firstDef?.definition || entry.word;
        const example = customExample || firstDef?.example;

        await dictionaryApi.addWordToDeck({
          deckId,
          front: entry.word,
          back,
          example,
        });

        setAddedDeckId(deckId);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
        return true;
      } catch (err: unknown) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => undefined);
        setError(err instanceof Error ? err.message : 'Не вдалося додати слово в колоду');
        return false;
      } finally {
        setIsAdding(false);
      }
    },
    [entry],
  );

  const clear = useCallback(() => {
    setQuery('');
    setEntry(null);
    setError(null);
    setAddedDeckId(null);
  }, []);

  return {
    query,
    setQuery,
    entry,
    isLoading,
    error,
    decks,
    isAdding,
    addedDeckId,
    recentSearches,
    search,
    addToDeck,
    clear,
  };
};
