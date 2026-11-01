import { supabase } from '@/shared/lib/supabase';
import { Card, CardInput } from '../types';

interface CardRow {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  example: string | null;
  repetitions: number;
  interval_days: number;
  ease_factor: number | string;
  due_at: string;
  last_reviewed_at: string | null;
  created_at: string;
}

const CARD_COLUMNS =
  'id, deck_id, front, back, example, repetitions, interval_days, ease_factor, due_at, last_reviewed_at, created_at';

const toCard = (row: CardRow): Card => ({
  id: row.id,
  deckId: row.deck_id,
  front: row.front,
  back: row.back,
  example: row.example,
  repetitions: row.repetitions,
  intervalDays: row.interval_days,
  easeFactor: Number(row.ease_factor),
  dueAt: row.due_at,
  isDue: new Date(row.due_at).getTime() <= Date.now(),
  lastReviewedAt: row.last_reviewed_at,
  createdAt: row.created_at,
});

const toPayload = (input: CardInput) => ({
  front: input.front.trim(),
  back: input.back.trim(),
  example: input.example.trim() || null,
});

export const cardsApi = {
  async getCards(deckId: string): Promise<Card[]> {
    const { data, error } = await supabase
      .from('cards')
      .select(CARD_COLUMNS)
      .eq('deck_id', deckId)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return ((data ?? []) as CardRow[]).map(toCard);
  },

  async createCard(deckId: string, input: CardInput): Promise<void> {
    const { error } = await supabase.from('cards').insert({ deck_id: deckId, ...toPayload(input) });
    if (error) throw new Error(error.message);
  },

  async updateCard(id: string, input: CardInput): Promise<void> {
    const { error } = await supabase.from('cards').update(toPayload(input)).eq('id', id);
    if (error) throw new Error(error.message);
  },

  async deleteCard(id: string): Promise<void> {
    const { error } = await supabase.from('cards').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
