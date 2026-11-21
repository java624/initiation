import type { StudyCard } from '../types';
import { endOfDay, getDueCards } from './dueCards';

// Конструктор з локальними компонентами, щоб тести не залежали від часового поясу
const NOW = new Date(2026, 10, 21, 10, 0, 0);

const makeCard = (id: string, dueAt: Date): StudyCard => ({
  id,
  question: `q-${id}`,
  answer: `a-${id}`,
  sm2: { repetitions: 0, intervalDays: 0, easeFactor: 2.5, dueAt },
});

const ids = (cards: StudyCard[]): string[] => cards.map((card) => card.id);

describe('endOfDay', () => {
  it('повертає 23:59:59.999 того ж локального дня', () => {
    const result = endOfDay(NOW);

    expect(result).toEqual(new Date(2026, 10, 21, 23, 59, 59, 999));
  });

  it('не змінює вхідну дату', () => {
    const date = new Date(NOW);

    endOfDay(date);

    expect(date).toEqual(NOW);
  });
});

describe('getDueCards', () => {
  it('повертає порожній масив, якщо карток немає', () => {
    expect(getDueCards([], NOW)).toEqual([]);
  });

  it('включає прострочені картки, картки на зараз і на пізніше сьогодні', () => {
    const cards = [
      makeCard('overdue', new Date(2026, 10, 18, 9, 0)),
      makeCard('now', NOW),
      makeCard('later-today', new Date(2026, 10, 21, 23, 0)),
    ];

    expect(ids(getDueCards(cards, NOW))).toEqual(['overdue', 'now', 'later-today']);
  });

  it('виключає картки, призначені на завтра і далі', () => {
    const cards = [
      makeCard('tomorrow', new Date(2026, 10, 22, 0, 0, 0, 0)),
      makeCard('next-week', new Date(2026, 10, 28, 10, 0)),
    ];

    expect(getDueCards(cards, NOW)).toEqual([]);
  });

  it('межа дня: 23:59:59.999 сьогодні входить, 00:00:00.000 завтра ні', () => {
    const cards = [
      makeCard('last-ms-today', new Date(2026, 10, 21, 23, 59, 59, 999)),
      makeCard('first-ms-tomorrow', new Date(2026, 10, 22, 0, 0, 0, 0)),
    ];

    expect(ids(getDueCards(cards, NOW))).toEqual(['last-ms-today']);
  });

  it('сортує за dueAt: найбільш прострочені першими', () => {
    const cards = [
      makeCard('b', new Date(2026, 10, 20, 12, 0)),
      makeCard('c', NOW),
      makeCard('a', new Date(2026, 10, 15, 12, 0)),
    ];

    expect(ids(getDueCards(cards, NOW))).toEqual(['a', 'b', 'c']);
  });

  it('обмежує кількість карток параметром limit', () => {
    const cards = [
      makeCard('a', new Date(2026, 10, 15)),
      makeCard('b', new Date(2026, 10, 16)),
      makeCard('c', new Date(2026, 10, 17)),
    ];

    expect(ids(getDueCards(cards, NOW, 2))).toEqual(['a', 'b']);
  });

  it('limit більший за кількість карток повертає всі due-картки', () => {
    const cards = [makeCard('a', new Date(2026, 10, 15)), makeCard('b', new Date(2026, 10, 16))];

    expect(ids(getDueCards(cards, NOW, 100))).toEqual(['a', 'b']);
  });

  it('limit 0 повертає порожній масив', () => {
    const cards = [makeCard('a', new Date(2026, 10, 15))];

    expect(getDueCards(cards, NOW, 0)).toEqual([]);
  });

  it('limit застосовується після фільтрації та сортування', () => {
    const cards = [
      makeCard('tomorrow', new Date(2026, 10, 22, 8, 0)),
      makeCard('newer', new Date(2026, 10, 20)),
      makeCard('older', new Date(2026, 10, 10)),
    ];

    expect(ids(getDueCards(cards, NOW, 1))).toEqual(['older']);
  });

  it('не змінює вхідний масив і повертає новий', () => {
    const cards = [makeCard('b', new Date(2026, 10, 20)), makeCard('a', new Date(2026, 10, 10))];
    const originalOrder = ids(cards);

    const result = getDueCards(cards, NOW);

    expect(ids(cards)).toEqual(originalOrder);
    expect(result).not.toBe(cards);
  });
});
