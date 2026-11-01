import { supabase } from '@/shared/lib/supabase';
import {
  DECK_COLOR_KEYS,
  DECK_ICON_KEYS,
  DEFAULT_DECK_COLOR,
  DEFAULT_DECK_ICON,
  DeckColorKey,
  DeckIconKey,
} from '../constants';
import { Deck, DeckInput, DeckWithStats } from '../types';

interface DeckRow {
  id: string;
  name: string;
  description: string | null;
  color: string;
  icon: string;
  created_at: string;
  updated_at: string;
}

interface CardStatRow {
  deck_id: string;
  due_at: string;
}

const DECK_COLUMNS = 'id, name, description, color, icon, created_at, updated_at';

const isColorKey = (value: string): value is DeckColorKey =>
  (DECK_COLOR_KEYS as readonly string[]).includes(value);

const isIconKey = (value: string): value is DeckIconKey =>
  (DECK_ICON_KEYS as readonly string[]).includes(value);

const toDeck = (row: DeckRow): Deck => ({
  id: row.id,
  name: row.name,
  description: row.description,
  color: isColorKey(row.color) ? row.color : DEFAULT_DECK_COLOR,
  icon: isIconKey(row.icon) ? row.icon : DEFAULT_DECK_ICON,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const toPayload = (input: DeckInput) => ({
  name: input.name.trim(),
  description: input.description.trim() || null,
  color: input.color,
  icon: input.icon,
});

export const decksApi = {
  async getDecks(): Promise<DeckWithStats[]> {
    const { data: deckRows, error } = await supabase
      .from('decks')
      .select(DECK_COLUMNS)
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);

    const { data: cardRows, error: cardsError } = await supabase
      .from('cards')
      .select('deck_id, due_at');
    if (cardsError) throw new Error(cardsError.message);

    // Рахуємо картки та ті, що пора повторити, по кожній колоді
    const nowMs = Date.now();
    const stats = new Map<string, { total: number; due: number }>();
    ((cardRows ?? []) as CardStatRow[]).forEach((card) => {
      const entry = stats.get(card.deck_id) ?? { total: 0, due: 0 };
      entry.total += 1;
      if (new Date(card.due_at).getTime() <= nowMs) entry.due += 1;
      stats.set(card.deck_id, entry);
    });

    return ((deckRows ?? []) as DeckRow[]).map((row) => ({
      ...toDeck(row),
      cardsCount: stats.get(row.id)?.total ?? 0,
      dueCount: stats.get(row.id)?.due ?? 0,
    }));
  },

  async createDeck(input: DeckInput): Promise<Deck> {
    const { data, error } = await supabase
      .from('decks')
      .insert(toPayload(input))
      .select(DECK_COLUMNS)
      .single();
    if (error) throw new Error(error.message);
    return toDeck(data as DeckRow);
  },

  async updateDeck(id: string, input: DeckInput): Promise<void> {
    const { error } = await supabase.from('decks').update(toPayload(input)).eq('id', id);
    if (error) throw new Error(error.message);
  },

  async deleteDeck(id: string): Promise<void> {
    const { error } = await supabase.from('decks').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },
};
