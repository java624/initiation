import { mapCardRow, mapSm2ToColumns } from './studyCard.mapper';
import type { CardRow } from './studyCard.mapper';

const DUE_ISO = '2026-11-01T10:00:00.000Z';

const makeRow = (overrides: Partial<CardRow> = {}): CardRow => ({
  id: 'card-1',
  front: 'Hello',
  back: 'Привіт',
  interval_days: 6,
  repetition_number: 2,
  easiness_factor: 2.5,
  next_review_at: DUE_ISO,
  ...overrides,
});

describe('mapCardRow', () => {
  it('перейменовує колонки БД у доменну модель картки', () => {
    expect(mapCardRow(makeRow())).toEqual({
      id: 'card-1',
      question: 'Hello',
      answer: 'Привіт',
      sm2: {
        repetitions: 2,
        intervalDays: 6,
        easeFactor: 2.5,
        dueAt: new Date(DUE_ISO),
      },
    });
  });

  it('конвертує easiness_factor-рядок у число', () => {
    const result = mapCardRow(makeRow({ easiness_factor: '2.36' }));

    expect(result.sm2.easeFactor).toBe(2.36);
  });

  it('повертає dueAt як Date', () => {
    const result = mapCardRow(makeRow());

    expect(result.sm2.dueAt).toBeInstanceOf(Date);
    expect(result.sm2.dueAt.toISOString()).toBe(DUE_ISO);
  });
});

describe('mapSm2ToColumns', () => {
  it('перетворює SM-2 стан у колонки таблиці cards', () => {
    const result = mapSm2ToColumns({
      repetitions: 3,
      intervalDays: 15,
      easeFactor: 2.36,
      dueAt: new Date(DUE_ISO),
    });

    expect(result).toEqual({
      interval_days: 15,
      repetition_number: 3,
      easiness_factor: 2.36,
      next_review_at: DUE_ISO,
    });
  });

  it('є зворотною операцією до mapCardRow', () => {
    const row = makeRow({ easiness_factor: 2.36, interval_days: 14, repetition_number: 3 });

    const columns = mapSm2ToColumns(mapCardRow(row).sm2);

    expect(columns).toEqual({
      interval_days: row.interval_days,
      repetition_number: row.repetition_number,
      easiness_factor: 2.36,
      next_review_at: row.next_review_at,
    });
  });
});
