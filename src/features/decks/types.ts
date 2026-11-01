import { DeckColorKey, DeckIconKey } from './constants';

export interface Deck {
  id: string;
  name: string;
  description: string | null;
  color: DeckColorKey;
  icon: DeckIconKey;
  createdAt: string;
  updatedAt: string;
}

export interface DeckWithStats extends Deck {
  cardsCount: number;
  dueCount: number;
}

export interface DeckInput {
  name: string;
  description: string;
  color: DeckColorKey;
  icon: DeckIconKey;
}
