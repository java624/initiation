import type { Sm2Result, StudyCard } from '../types';

/** Рядок таблиці public.cards (лише потрібні для навчання колонки). */
export interface CardRow {
  id: string;
  front: string;
  back: string;
  interval_days: number;
  repetition_number: number;
  // numeric(4,2): залежно від драйвера може прийти рядком
  easiness_factor: number | string;
  next_review_at: string;
}

export interface Sm2Columns {
  interval_days: number;
  repetition_number: number;
  easiness_factor: number;
  next_review_at: string;
}

export const mapCardRow = (row: CardRow): StudyCard => ({
  id: row.id,
  question: row.front,
  answer: row.back,
  sm2: {
    repetitions: row.repetition_number,
    intervalDays: row.interval_days,
    easeFactor: Number(row.easiness_factor),
    dueAt: new Date(row.next_review_at),
  },
});

export const mapSm2ToColumns = (sm2: Sm2Result): Sm2Columns => ({
  interval_days: sm2.intervalDays,
  repetition_number: sm2.repetitions,
  easiness_factor: sm2.easeFactor,
  next_review_at: sm2.dueAt.toISOString(),
});
