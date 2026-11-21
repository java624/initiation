import { createInitialSm2State } from '../lib/sm2';
import type { StudyCard } from '../types';
import { selectCurrentCard, selectLastReviewed, useStudySessionStore } from './studySession.store';

const NOW = new Date('2026-11-01T10:00:00.000Z');

const makeCards = (): StudyCard[] => [
  { id: 'card-1', question: 'Hello', answer: 'Привіт', sm2: createInitialSm2State(NOW) },
  { id: 'card-2', question: 'Bye', answer: 'Бувай', sm2: createInitialSm2State(NOW) },
];

const getState = () => useStudySessionStore.getState();

describe('useStudySessionStore', () => {
  beforeEach(() => {
    useStudySessionStore.setState({ session: null });
  });

  it('починає без активної сесії', () => {
    expect(getState().session).toBeNull();
  });

  it('start створює сесію з переданими картками та id', () => {
    getState().start(makeCards(), 'session-1', NOW);

    const { session } = getState();
    expect(session?.id).toBe('session-1');
    expect(session?.cards).toHaveLength(2);
    expect(session?.currentIndex).toBe(0);
    expect(session?.isCompleted).toBe(false);
  });

  it('start замінює попередню сесію', () => {
    getState().start(makeCards(), 'session-1', NOW);
    getState().rate('good', NOW);
    getState().start(makeCards(), 'session-2', NOW);

    expect(getState().session?.id).toBe('session-2');
    expect(getState().session?.results).toEqual([]);
  });

  it('rate без активної сесії нічого не робить', () => {
    getState().rate('good', NOW);

    expect(getState().session).toBeNull();
  });

  it('rate додає оцінку та переходить до наступної картки', () => {
    getState().start(makeCards(), 'session-1', NOW);

    getState().rate('good', NOW);

    const { session } = getState();
    expect(session?.results).toEqual([{ cardId: 'card-1', rating: 'good' }]);
    expect(session?.currentIndex).toBe(1);
  });

  it('після оцінки всіх карток сесія завершується', () => {
    getState().start(makeCards(), 'session-1', NOW);

    getState().rate('good', NOW);
    getState().rate('easy', NOW);

    const { session } = getState();
    expect(session?.isCompleted).toBe(true);
    expect(session?.completedAt).toEqual(NOW);
  });

  it('reset прибирає сесію', () => {
    getState().start(makeCards(), 'session-1', NOW);

    getState().reset();

    expect(getState().session).toBeNull();
  });
});

describe('selectCurrentCard', () => {
  beforeEach(() => {
    useStudySessionStore.setState({ session: null });
  });

  it('повертає null, якщо сесії немає', () => {
    expect(selectCurrentCard(getState())).toBeNull();
  });

  it('повертає поточну картку і міняється після оцінки', () => {
    getState().start(makeCards(), 'session-1', NOW);
    expect(selectCurrentCard(getState())?.id).toBe('card-1');

    getState().rate('good', NOW);

    expect(selectCurrentCard(getState())?.id).toBe('card-2');
  });

  it('повертає null, коли сесія завершена', () => {
    getState().start(makeCards(), 'session-1', NOW);
    getState().rate('good', NOW);
    getState().rate('good', NOW);

    expect(selectCurrentCard(getState())).toBeNull();
  });
});

describe('selectLastReviewed', () => {
  beforeEach(() => {
    useStudySessionStore.setState({ session: null });
  });

  it('повертає null, якщо сесії немає', () => {
    expect(selectLastReviewed(getState())).toBeNull();
  });

  it('повертає null, поки жодної картки не оцінено', () => {
    getState().start(makeCards(), 'session-1', NOW);

    expect(selectLastReviewed(getState())).toBeNull();
  });

  it('повертає першу картку з оновленим SM-2 і поставленою оцінкою', () => {
    getState().start(makeCards(), 'session-1', NOW);

    getState().rate('hard', NOW);

    const reviewed = selectLastReviewed(getState());
    expect(reviewed?.rating).toBe('hard');
    expect(reviewed?.card.id).toBe('card-1');
    expect(reviewed?.card.sm2.easeFactor).toBe(2.36);
    expect(reviewed?.card.sm2.repetitions).toBe(1);
  });

  it('після кожної оцінки повертає саме останню оцінену картку', () => {
    getState().start(makeCards(), 'session-1', NOW);

    getState().rate('good', NOW);
    getState().rate('easy', NOW);

    const reviewed = selectLastReviewed(getState());
    expect(reviewed?.card.id).toBe('card-2');
    expect(reviewed?.rating).toBe('easy');
  });
});
