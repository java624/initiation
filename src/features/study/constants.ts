import { Rating } from './types';

export const DAY_MS = 86_400_000;

export const SM2 = {
  INITIAL_EASE_FACTOR: 2.5,
  MIN_EASE_FACTOR: 1.3,
  PASS_QUALITY: 3,
  MAX_QUALITY: 5,
  FIRST_INTERVAL_DAYS: 1,
  SECOND_INTERVAL_DAYS: 6,
  EF_BASE_DELTA: 0.1,
  EF_QUALITY_FACTOR: 0.08,
  EF_QUALITY_SQUARE: 0.02,
  EF_PRECISION: 100,
} as const;

// Оцінка користувача -> якість відповіді за шкалою SM-2 (0-5)
export const RATING_QUALITY: Record<Rating, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
};

export const FLIP = {
  DURATION_MS: 350,
  PERSPECTIVE: 1000,
  HALF_TURN_DEG: 180,
  FULL_TURN_DEG: 360,
} as const;

export const RATING_ORDER: readonly Rating[] = ['again', 'hard', 'good', 'easy'];

export const RATING_I18N_KEYS = {
  again: { label: 'study.rating.again.label', a11y: 'study.rating.again.a11y' },
  hard: { label: 'study.rating.hard.label', a11y: 'study.rating.hard.a11y' },
  good: { label: 'study.rating.good.label', a11y: 'study.rating.good.a11y' },
  easy: { label: 'study.rating.easy.label', a11y: 'study.rating.easy.a11y' },
} as const satisfies Record<Rating, { label: string; a11y: string }>;

// Оцінка -> значення колонки card_reviews.rating (1..4)
export const RATING_TO_DB: Record<Rating, 1 | 2 | 3 | 4> = {
  again: 1,
  hard: 2,
  good: 3,
  easy: 4,
};
