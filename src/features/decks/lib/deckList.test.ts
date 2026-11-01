import { DeckWithStats } from '../types';
import { filterAndSortDecks } from './deckList';

const makeDeck = (overrides: Partial<DeckWithStats>): DeckWithStats => ({
  id: 'id',
  name: 'Deck',
  description: null,
  color: 'purple',
  icon: 'book-open',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  cardsCount: 0,
  dueCount: 0,
  ...overrides,
});

const DECKS: DeckWithStats[] = [
  makeDeck({ id: '1', name: 'Banana', createdAt: '2026-01-01T00:00:00.000Z', dueCount: 2 }),
  makeDeck({
    id: '2',
    name: 'Apple',
    description: 'Fruit words',
    createdAt: '2026-03-01T00:00:00.000Z',
    dueCount: 5,
  }),
  makeDeck({ id: '3', name: 'Cherry', createdAt: '2026-02-01T00:00:00.000Z', dueCount: 0 }),
];

const ids = (decks: DeckWithStats[]): string[] => decks.map((deck) => deck.id);

describe('filterAndSortDecks', () => {
  it('сортує за датою створення (нові першими)', () => {
    expect(ids(filterAndSortDecks(DECKS, '', 'recent'))).toEqual(['2', '3', '1']);
  });

  it('сортує за назвою', () => {
    expect(ids(filterAndSortDecks(DECKS, '', 'name'))).toEqual(['2', '1', '3']);
  });

  it('сортує за кількістю карток на повторення', () => {
    expect(ids(filterAndSortDecks(DECKS, '', 'due'))).toEqual(['2', '1', '3']);
  });

  it('шукає за назвою без урахування регістру', () => {
    expect(ids(filterAndSortDecks(DECKS, 'APP', 'recent'))).toEqual(['2']);
  });

  it('шукає за описом', () => {
    expect(ids(filterAndSortDecks(DECKS, 'fruit', 'recent'))).toEqual(['2']);
  });

  it('порожній запит повертає всі колоди', () => {
    expect(filterAndSortDecks(DECKS, '   ', 'name')).toHaveLength(3);
  });

  it('не змінює вхідний масив', () => {
    const copy = [...DECKS];
    filterAndSortDecks(DECKS, '', 'name');
    expect(DECKS).toEqual(copy);
  });
});
