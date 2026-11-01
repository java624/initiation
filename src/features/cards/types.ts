export interface Card {
  id: string;
  deckId: string;
  front: string;
  back: string;
  example: string | null;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueAt: string;
  isDue: boolean;
  lastReviewedAt: string | null;
  createdAt: string;
}

export interface CardInput {
  front: string;
  back: string;
  example: string;
}
