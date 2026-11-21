import type { CardResult } from '../types';
import { calculateSessionStats } from './sessionStats';

describe('calculateSessionStats', () => {
  it('повертає нулі для порожнього списку результатів', () => {
    expect(calculateSessionStats([])).toEqual({ again: 0, hard: 0, good: 0, easy: 0 });
  });

  it('рахує кількість кожної оцінки', () => {
    const results: CardResult[] = [
      { cardId: '1', rating: 'good' },
      { cardId: '2', rating: 'again' },
      { cardId: '3', rating: 'good' },
      { cardId: '4', rating: 'easy' },
      { cardId: '5', rating: 'hard' },
      { cardId: '6', rating: 'good' },
    ];

    expect(calculateSessionStats(results)).toEqual({ again: 1, hard: 1, good: 3, easy: 1 });
  });

  it('усі оцінки однакові', () => {
    const results: CardResult[] = [
      { cardId: '1', rating: 'easy' },
      { cardId: '2', rating: 'easy' },
    ];

    expect(calculateSessionStats(results)).toEqual({ again: 0, hard: 0, good: 0, easy: 2 });
  });

  it('одна й та сама картка, оцінена кілька разів, рахується кожного разу', () => {
    const results: CardResult[] = [
      { cardId: '1', rating: 'again' },
      { cardId: '1', rating: 'good' },
    ];

    expect(calculateSessionStats(results)).toEqual({ again: 1, hard: 0, good: 1, easy: 0 });
  });

  it('не змінює вхідний масив', () => {
    const results: CardResult[] = [{ cardId: '1', rating: 'hard' }];
    const snapshot = structuredClone(results);

    calculateSessionStats(results);

    expect(results).toEqual(snapshot);
  });
});
