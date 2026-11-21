import type { CardResult, StudySessionStats } from '../types';

/**
 * Рахує, скільки разів користувач поставив кожну оцінку за сесію.
 * Чиста функція: вхідний масив не змінюється.
 */
export const calculateSessionStats = (results: CardResult[]): StudySessionStats => {
  const stats: StudySessionStats = { again: 0, hard: 0, good: 0, easy: 0 };

  for (const { rating } of results) {
    stats[rating] += 1;
  }

  return stats;
};
