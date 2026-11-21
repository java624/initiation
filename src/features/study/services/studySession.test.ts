import { DAY_MS } from '../constants';
import { createInitialSm2State } from '../lib/sm2';
import type { StudySession } from '../types';
import { createStudySession, submitCardRating } from './studySession';

const NOW = new Date('2026-11-01T10:00:00.000Z');

// Фабрика замість спільного об'єкта: кожен тест отримує свіжу сесію
const makeSession = (overrides: Partial<StudySession> = {}): StudySession => ({
  id: 'test-session',
  currentIndex: 0,
  results: [],
  cards: [
    { id: 'card-1', question: 'Hello', answer: 'Привіт', sm2: createInitialSm2State(NOW) },
    { id: 'card-2', question: 'Bye', answer: 'Бувай', sm2: createInitialSm2State(NOW) },
  ],
  startedAt: NOW,
  completedAt: null,
  isCompleted: false,
  ...overrides,
});

describe('createStudySession', () => {
  it('створює порожню незавершену сесію з переданим id', () => {
    const cards = makeSession().cards;
    const result = createStudySession(cards, 'abc', NOW);

    expect(result).toEqual({
      id: 'abc',
      currentIndex: 0,
      results: [],
      cards,
      startedAt: NOW,
      completedAt: null,
      isCompleted: false,
    });
  });
});

describe('submitCardRating', () => {
  it('додає оцінку та переходить до наступної картки, не мутуючи вхідну сесію', () => {
    const session = makeSession();
    const snapshot = structuredClone(session);

    const result = submitCardRating(session, 'good', NOW);

    expect(result.results).toEqual([{ cardId: 'card-1', rating: 'good' }]);
    expect(result.currentIndex).toBe(1);
    expect(result.isCompleted).toBe(false);
    expect(result.completedAt).toBeNull();
    expect(session).toEqual(snapshot);
  });

  it('завершує сесію після оцінювання останньої картки', () => {
    const session = makeSession({ currentIndex: 1 });

    const result = submitCardRating(session, 'good', NOW);

    expect(result.isCompleted).toBe(true);
    expect(result.currentIndex).toBe(2);
    expect(result.completedAt).toEqual(NOW);
  });

  it('завершує сесію з однієї картки одразу', () => {
    const session = makeSession({ cards: [makeSession().cards[0]] });

    const result = submitCardRating(session, 'easy', NOW);

    expect(result.isCompleted).toBe(true);
    expect(result.results).toHaveLength(1);
  });

  it('не оцінює повторно завершену сесію', () => {
    const completed = makeSession({ isCompleted: true });

    const result = submitCardRating(completed, 'good', NOW);

    expect(result).toBe(completed);
  });

  it('повертає сесію без змін, якщо картки за поточним індексом не існує', () => {
    const invalid = makeSession({ currentIndex: 5 });

    const result = submitCardRating(invalid, 'good', NOW);

    expect(result).toBe(invalid);
  });

  it('оновлює лише поточну картку, інші лишаються без змін', () => {
    const session = makeSession();

    const result = submitCardRating(session, 'good', NOW);

    expect(result.cards[1]).toEqual(session.cards[1]);
  });

  it.each([
    // rating, repetitions, intervalDays, easeFactor
    ['again', 0, 1, 2.5],
    ['hard', 1, 1, 2.36],
    ['good', 1, 1, 2.5],
    ['easy', 1, 1, 2.6],
  ] as const)('оцінка "%s" оновлює SM-2 стан картки', (rating, repetitions, intervalDays, ease) => {
    const result = submitCardRating(makeSession(), rating, NOW);
    const sm2 = result.cards[0].sm2;

    expect(sm2.repetitions).toBe(repetitions);
    expect(sm2.intervalDays).toBe(intervalDays);
    expect(sm2.easeFactor).toBe(ease);
    expect(sm2.dueAt.getTime()).toBe(NOW.getTime() + DAY_MS);
  });
});
