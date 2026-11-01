import { DeckSort } from '../constants';
import { DeckWithStats } from '../types';

export const filterAndSortDecks = (
  decks: DeckWithStats[],
  query: string,
  sort: DeckSort,
): DeckWithStats[] => {
  const needle = query.trim().toLowerCase();
  const filtered = needle
    ? decks.filter(
        (deck) =>
          deck.name.toLowerCase().includes(needle) ||
          (deck.description ?? '').toLowerCase().includes(needle),
      )
    : decks;

  const sorted = [...filtered];
  if (sort === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'due') {
    sorted.sort((a, b) => b.dueCount - a.dueCount || a.name.localeCompare(b.name));
  } else {
    sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return sorted;
};
